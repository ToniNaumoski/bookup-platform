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

      <!-- <input
      v-else-if="field.type === 'file'"
      :id="field.name"
      :name="field.name"
      type="file"
      :multiple="field.multiple"
      :accept="field.accept"
      class="w-full border p-2 rounded"
      @change="handleFileChange($event, field)"
    /> -->

      <!-- Hidden native input -->
      <div v-else-if="field.type === 'file'">
  <!-- Hidden native input -->
  <input
    ref="fileInput"
    type="file"
    :multiple="field.multiple"
    :accept="field.accept"
    class="hidden"
    @change="handleFileChange($event, field)"
  />

  <!-- Custom button -->
  <button
    type="button"
    class="px-4 py-2 bg-blue-600 text-white rounded"
    @click="fileInput.value.click()"
  >
    Select Images
  </button>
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
import { ref } from 'vue';

const fileInput = ref(null);
// defineProps({
//   fields: Array,        // Array of field configs
//   model: Object,        // Bound form data object
//   errors: Object        // Optional: Validation messages
// });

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

  // Validate max files
  const existingFiles = props.model[field.name] || [];
  if (field.maxFiles && newFiles.length + existingFiles.length > field.maxFiles) {
    alert(`You can upload up to ${field.maxFiles} images`);
    event.target.value = '';
    return;
  }

  // Validate file types
  const allowedTypes = ['image/png', 'image/jpeg'];
  const invalidFiles = newFiles.filter(file => !allowedTypes.includes(file.type));
  if (invalidFiles.length > 0) {
    alert('Only PNG or JPEG images are allowed');
    event.target.value = '';
    return;
  }

  // Append new files to existing files
  emit('update:model', {
    ...props.model,
    [field.name]: [...existingFiles, ...newFiles]
  });

  // Reset input to allow re-selecting the same file
 // event.target.value = '';
}

</script>