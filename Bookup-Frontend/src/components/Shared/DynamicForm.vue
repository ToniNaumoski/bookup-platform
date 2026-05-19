<template>
  <div>
    <div
      v-for="(field, index) in fields"
      :key="index"
      class="mb-4"
    >
      <label :for="field.name" class="block font-medium mb-1">
        {{ field.label }}
        <span v-if="field.required" class="text-red-500">*</span>
      </label>
      
      <!-- Handle textarea -->
      <textarea
        v-if="field.type === 'textarea'"
        :id="field.name"
        :name="field.name"
        :placeholder="field.placeholder"
        :autocomplete="field.autocomplete || 'off'"
        :title="field.title"
        class="w-full border p-2 rounded overflow-hidden resize-none"
        :required="field.required"
        :minlength="field.minLength"
        :maxlength="field.maxLength"
        :value="model[field.name]"
        @input="handleTextareaInput($event, field.name)"
      ></textarea>

      <!-- Handle file input -->
      <div v-else-if="field.type === 'file'" class="space-y-2">
        <!-- Hidden native input -->
        <input
          :ref="el => fileInputs[field.name] = el"
          type="file"
          :multiple="field.multiple"
          :accept="field.accept"
          class="hidden"
          @change="handleFileChange($event, field)"
        />

        <!-- Custom button -->
        <button
          type="button"
          class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          @click="fileInputs[field.name]?.click()"
        >
          {{ field.buttonText || 'Select Files' }}
        </button>

        <!-- Display selected images -->
        <div v-if="model[field.name] && model[field.name].length > 0" class="mt-3">
          <p class="text-sm text-gray-600 mb-3">Selected images ({{ model[field.name].length }}):</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div
              v-for="(file, fileIndex) in model[field.name]"
              :key="fileIndex"
              class="relative group"
            >
              <!-- Image preview -->
              <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200 hover:border-gray-300 transition-colors">
                <img
                  :src="getImagePreview(file)"
                  :alt="file.name"
                  class="w-full h-full object-cover"
                  @error="handleImageError($event, file)"
                />
              </div>
              
              <!-- Delete button -->
              <button
                type="button"
                class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                @click="removeFile(field.name, fileIndex)"
                title="Remove image"
              >
                ×
              </button>
              
              <!-- File name overlay -->
              <div class="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <p class="truncate">{{ file.name }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
   
      <!-- Handle regular inputs -->
      <input
        v-else
        :id="field.name"
        :type="field.type"
        :name="field.name"
        :placeholder="field.placeholder"
        :autocomplete="field.autocomplete || 'off'"
        :title="field.title"
        class="w-full border p-2 rounded"
        :value="model[field.name]"
        :required="field.required"
        :minlength="field.minLength"
        :maxlength="field.maxLength"
        :pattern="field.pattern"
        @input="$emit('update:model', { ...model, [field.name]: $event.target.value })"
      />

      <!-- Validation message from parent (optional) -->
      <p v-if="errors?.[field.name]" class="text-sm text-red-500 mt-1">
        {{ errors[field.name] }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onUnmounted } from 'vue';

// Use reactive object to store multiple file input refs
const fileInputs = reactive({});

// Store object URLs for cleanup
const imagePreviewUrls = reactive({});

const props = defineProps({
  fields: Array,        // Array of field configs
  model: Object,        // Bound form data object
  errors: Object        // Optional: Validation messages
});

const emit = defineEmits(['update:model']);

function handleTextareaInput(event, fieldName) {
  const el = event.target;
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
  
  emit('update:model', {
    ...props.model,
    [fieldName]: el.value
  });
}

function handleFileChange(event, field) {
  const newFiles = Array.from(event.target.files);

  if (newFiles.length === 0) return;

  // Get existing files or initialize as empty array
  const existingFiles = props.model[field.name] || [];

  // Validate max files
  if (field.maxFiles && newFiles.length + existingFiles.length > field.maxFiles) {
    alert(`You can upload up to ${field.maxFiles} files`);
    event.target.value = '';
    return;
  }

  // Validate file types if specified
  if (field.accept) {
    const allowedTypes = field.accept.split(',').map(type => type.trim());
    const invalidFiles = newFiles.filter(file => {
      return !allowedTypes.some(allowedType => {
        if (allowedType.startsWith('.')) {
          // Handle file extensions like .jpg, .png
          return file.name.toLowerCase().endsWith(allowedType.toLowerCase());
        } else {
          // Handle MIME types like image/jpeg
          return file.type === allowedType;
        }
      });
    });

    if (invalidFiles.length > 0) {
      alert(`Invalid file type. Allowed types: ${field.accept}`);
      event.target.value = '';
      return;
    }
  }

  // Update model with new files
  if (field.multiple) {
    // Append new files to existing files for multiple selection
    emit('update:model', {
      ...props.model,
      [field.name]: [...existingFiles, ...newFiles]
    });
  } else {
    // Replace existing file for single selection
    emit('update:model', {
      ...props.model,
      [field.name]: newFiles
    });
  }

  // Reset input to allow re-selecting the same file
  event.target.value = '';
}

function removeFile(fieldName, fileIndex) {
  const currentFiles = [...(props.model[fieldName] || [])];
  const fileToRemove = currentFiles[fileIndex];
  
  // Clean up object URL if it exists
  if (fileToRemove && imagePreviewUrls[getFileKey(fileToRemove)]) {
    URL.revokeObjectURL(imagePreviewUrls[getFileKey(fileToRemove)]);
    delete imagePreviewUrls[getFileKey(fileToRemove)];
  }
  
  currentFiles.splice(fileIndex, 1);
  
  emit('update:model', {
    ...props.model,
    [fieldName]: currentFiles
  });
}

function getFileKey(file) {
  // Create a unique key for the file
  return `${file.name}-${file.size}-${file.lastModified}`;
}

function getImagePreview(file) {
  const fileKey = getFileKey(file);
  
  // Check if we already have a URL for this file
  if (imagePreviewUrls[fileKey]) {
    return imagePreviewUrls[fileKey];
  }
  
  // Create new object URL and store it
  const url = URL.createObjectURL(file);
  imagePreviewUrls[fileKey] = url;
  return url;
}

function handleImageError(event, file) {
  // Handle case where image fails to load
  event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIxIDMuNUwzIDIxLjVNMjEgMjAuNUwzIDIuNU0zIDEyTDUgMTBMMTMgMThMMTUgMTZMMjEgMTIiIHN0cm9rZT0iIzk5OTk5OSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+';
  event.target.alt = 'Failed to load image';
  console.error('Failed to load image preview for:', file.name);
}

// Cleanup object URLs when component is unmounted
onUnmounted(() => {
  Object.values(imagePreviewUrls).forEach(url => {
    URL.revokeObjectURL(url);
  });
});

</script>