<template>
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-4xl mx-auto px-4">
        <!-- Header -->
        <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Креирај го твојот бизнис</h1>
          <p class="text-gray-600">Пополни ги податоците за да го направиш видлив твојот бизнис на rezerviraj.mk</p>
        </div>
  
        <!-- Navigation Tabs -->
        <div class="bg-white rounded-lg shadow-sm mb-6">
          <div class="border-b border-gray-200">
            <nav class="flex space-x-8 px-6" aria-label="Tabs">
              <button
                @click="activeTab = 'basic'"
                :class="[
                  'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                  activeTab === 'basic'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                ]"
              >
                Основни информации
              </button>
              <button
                @click="activeTab = 'location'"
                :class="[
                  'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                  activeTab === 'location'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                ]"
              >
                Локација
              </button>
              <button
                @click="activeTab = 'hours'"
                :class="[
                  'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                  activeTab === 'hours'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                ]"
              >
                Работно време
              </button>
              <button
                @click="activeTab = 'media'"
                :class="[
                  'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                  activeTab === 'media'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                ]"
              >
                Слики
              </button>
            </nav>
          </div>
        </div>
  
        <div class="bg-white rounded-lg shadow-sm p-6">
          
          <!-- Basic Information Tab -->
          <div v-if="activeTab === 'basic'" class="space-y-6">
            <!-- Business Name -->
            <div>
              <label for="businessName" class="block text-sm font-medium text-gray-700 mb-2">
                Име на бизнисот <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="businessName"
                v-model="formData.businessName"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Внеси го името на твојот бизнис"
              />
              <p v-if="errors.businessName" class="text-red-500 text-sm mt-1">{{ errors.businessName }}</p>
            </div>
  
            <!-- Description -->
            <div>
              <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                Краток опис <span class="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                rows="4"
                v-model="formData.description"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                placeholder="Опиши ги услугите што ги нудиш, стилот на работа..."
              />
              <p v-if="errors.description" class="text-red-500 text-sm mt-1">{{ errors.description }}</p>
            </div>
  
            <!-- Category -->
            <div>
              <label for="category" class="block text-sm font-medium text-gray-700 mb-2">
                Категорија <span class="text-red-500">*</span>
              </label>
              <select
                id="category"
                v-model="formData.category"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Избери категорија</option>
                <option v-for="category in categories" :key="category" :value="category">
                  {{ category }}
                </option>
              </select>
              <p v-if="errors.category" class="text-red-500 text-sm mt-1">{{ errors.category }}</p>
            </div>
          </div>
  
          <!-- Location Tab -->
          <div v-if="activeTab === 'location'" class="space-y-6">
            <div class="flex items-center mb-6">
              <svg class="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <h3 class="text-lg font-medium text-gray-900">Локација на бизнисот</h3>
            </div>
  
            <!-- City -->
            <div>
              <label for="city" class="block text-sm font-medium text-gray-700 mb-2">
                Град <span class="text-red-500">*</span>
              </label>
              <select
                id="city"
                v-model="formData.location.city"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Избери град</option>
                <option v-for="city in cities" :key="city" :value="city">
                  {{ city }}
                </option>
              </select>
              <p v-if="errors.city" class="text-red-500 text-sm mt-1">{{ errors.city }}</p>
            </div>
  
            <!-- Street -->
            <div>
              <label for="street" class="block text-sm font-medium text-gray-700 mb-2">
                Улица <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="street"
                v-model="formData.location.street"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Внеси ја улицата"
              />
              <p v-if="errors.street" class="text-red-500 text-sm mt-1">{{ errors.street }}</p>
            </div>
  
            <!-- Street Number -->
            <div>
              <label for="streetNumber" class="block text-sm font-medium text-gray-700 mb-2">
                Број <span class="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="streetNumber"
                v-model="formData.location.streetNumber"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Внеси го бројот"
              />
              <p v-if="errors.streetNumber" class="text-red-500 text-sm mt-1">{{ errors.streetNumber }}</p>
            </div>
  
            <!-- Full Address Preview -->
            <div v-if="formData.location.city || formData.location.street || formData.location.streetNumber" class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-sm font-medium text-gray-700 mb-2">Целосна адреса:</h4>
              <p class="text-gray-900">
                {{ [formData.location.street, formData.location.streetNumber].filter(Boolean).join(' ') }}
                <span v-if="formData.location.city">, {{ formData.location.city }}</span>
              </p>
            </div>
          </div>
  
          <!-- Working Hours Tab -->
          <div v-if="activeTab === 'hours'" class="space-y-4">
            <div class="flex items-center mb-6">
              <svg class="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h3 class="text-lg font-medium text-gray-900">Работно време</h3>
            </div>
            
            <div v-for="(dayName, day) in days" :key="day" class="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div class="w-24 text-sm font-medium text-gray-700">
                {{ dayName }}
              </div>
              
              <div class="flex items-center space-x-2">
                <input
                  type="checkbox"
                  :id="`${day}-closed`"
                  v-model="formData.workingHours[day].closed"
                  class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label :for="`${day}-closed`" class="text-sm text-gray-600">
                  Затворено
                </label>
              </div>
  
              <template v-if="!formData.workingHours[day].closed">
                <div class="flex items-center space-x-2">
                  <span class="text-sm text-gray-600">од</span>
                  <input
                    type="time"
                    v-model="formData.workingHours[day].open"
                    class="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div class="flex items-center space-x-2">
                  <span class="text-sm text-gray-600">до</span>
                  <input
                    type="time"
                    v-model="formData.workingHours[day].close"
                    class="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </template>
            </div>
          </div>
  
          <!-- Media Tab -->
          <div v-if="activeTab === 'media'" class="space-y-6">
            <div class="flex items-center mb-6">
              <svg class="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <h3 class="text-lg font-medium text-gray-900">Слики за бизнисот</h3>
            </div>
  
            <!-- Media Type Selection -->
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  Избери начин на прикажување:
                </label>
                <div class="space-y-2">
                  <label class="flex items-center">
                    <input
                      type="radio"
                      v-model="formData.mediaType"
                      value="cover"
                      class="text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span class="ml-2 text-sm text-gray-700">Cover слика (една главна слика)</span>
                  </label>
                  <label class="flex items-center">
                    <input
                      type="radio"
                      v-model="formData.mediaType"
                      value="gallery"
                      class="text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span class="ml-2 text-sm text-gray-700">Галерија (повеќе слики)</span>
                  </label>
                </div>
              </div>
  
              <!-- Cover Image Upload -->
              <div v-if="formData.mediaType === 'cover'">
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  Cover слика
                </label>
                
                <div v-if="formData.coverImage.length > 0" class="mb-4">
                  <div class="relative inline-block">
                    <img
                      :src="getImagePreview(formData.coverImage[0])"
                      alt="Cover preview"
                      class="w-full max-w-md h-48 object-cover rounded-lg border shadow-sm"
                    />
                    <button
                      type="button"
                      @click="removeCoverImage"
                      class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-colors"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                </div>
  
                <div>
                  <input
                    ref="coverInput"
                    type="file"
                    accept="image/*"
                    class="hidden"
                    @change="handleCoverUpload"
                  />
                  <button
                    type="button"
                    @click="$refs.coverInput.click()"
                    class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors inline-flex items-center"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                    </svg>
                    {{ formData.coverImage.length > 0 ? 'Смени cover слика' : 'Избери cover слика' }}
                  </button>
                  <p class="text-sm text-gray-500 mt-2">Препорачана големина: 1200x400 пиксели</p>
                </div>
              </div>
  
              <!-- Gallery Upload -->
              <div v-if="formData.mediaType === 'gallery'">
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  Галерија слики
                </label>
                
                <div class="mb-4">
                  <input
                    ref="galleryInput"
                    type="file"
                    multiple
                    accept="image/*"
                    class="hidden"
                    @change="handleGalleryUpload"
                  />
                  <button
                    type="button"
                    @click="$refs.galleryInput.click()"
                    class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors inline-flex items-center"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                    </svg>
                    Додај слики
                  </button>
                  <p class="text-sm text-gray-500 mt-2">Можеш да додадеш до 20 слики ({{ formData.gallery.length }}/20)</p>
                </div>
  
                <div v-if="formData.gallery.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <div v-for="(file, index) in formData.gallery" :key="index" class="relative group">
                    <img
                      :src="getImagePreview(file)"
                      :alt="`Gallery ${index + 1}`"
                      class="w-full h-32 object-cover rounded-lg border"
                    />
                    <button
                      type="button"
                      @click="removeGalleryImage(index)"
                      class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <!-- Action Buttons -->
          <div class="flex justify-between pt-6 border-t border-gray-200 mt-8">
            <button
              type="button"
              @click="previewBusiness"
              class="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-md transition-colors inline-flex items-center"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              Преглед
            </button>
            
            <button
              type="button"
              @click="submitForm"
              class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors inline-flex items-center"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
              </svg>
              Зачувај бизнис
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, onUnmounted } from 'vue'
  
  const activeTab = ref('basic')
  
  const formData = reactive({
    businessName: '',
    description: '',
    category: '',
    location: {
      city: '',
      street: '',
      streetNumber: ''
    },
    workingHours: {
      monday: { open: '09:00', close: '17:00', closed: false },
      tuesday: { open: '09:00', close: '17:00', closed: false },
      wednesday: { open: '09:00', close: '17:00', closed: false },
      thursday: { open: '09:00', close: '17:00', closed: false },
      friday: { open: '09:00', close: '17:00', closed: false },
      saturday: { open: '09:00', close: '15:00', closed: false },
      sunday: { open: '', close: '', closed: true }
    },
    mediaType: 'cover',
    coverImage: [],
    gallery: []
  })
  
  const errors = reactive({})
  const imageUrls = reactive({})
  
  const categories = [
    'Берберница',
    'Женски салон',
    'Козметички салон',
    'Фитнес центар',
    'Спа центар',
    'Масажа',
    'Стоматолог',
    'Ветеринар',
    'Автомеханичар',
    'Друго'
  ]
  
  const cities = [
    'Скопје',
    'Битола',
    'Куманово',
    'Прилep',
    'Тетово',
    'Велес',
    'Штип',
    'Охрид',
    'Гостивар',
    'Струмица',
    'Кавадарци',
    'Кочани',
    'Радовиш',
    'Гевгелија',
    'Дебар'
  ]
  
  const days = {
    monday: 'Понеделник',
    tuesday: 'Вторник',
    wednesday: 'Среда',
    thursday: 'Четврток',
    friday: 'Петок',
    saturday: 'Сабота',
    sunday: 'Недела'
  }
  
  const getImagePreview = (file) => {
    const key = `${file.name}-${file.size}`
    if (imageUrls[key]) {
      return imageUrls[key]
    }
    const url = URL.createObjectURL(file)
    imageUrls[key] = url
    return url
  }
  
  const handleCoverUpload = (event) => {
    const files = Array.from(event.target.files)
    if (files.length > 0) {
      formData.coverImage = [files[0]]
    }
    event.target.value = ''
  }
  
  const removeCoverImage = () => {
    if (formData.coverImage[0]) {
      const key = `${formData.coverImage[0].name}-${formData.coverImage[0].size}`
      if (imageUrls[key]) {
        URL.revokeObjectURL(imageUrls[key])
        delete imageUrls[key]
      }
    }
    formData.coverImage = []
  }
  
  const handleGalleryUpload = (event) => {
    const files = Array.from(event.target.files)
    const remainingSlots = 20 - formData.gallery.length
    
    if (files.length > remainingSlots) {
      alert(`Можеш да додадеш уште само ${remainingSlots} слики`)
      return
    }
    
    formData.gallery.push(...files)
    event.target.value = ''
  }
  
  const removeGalleryImage = (index) => {
    const file = formData.gallery[index]
    const key = `${file.name}-${file.size}`
    if (imageUrls[key]) {
      URL.revokeObjectURL(imageUrls[key])
      delete imageUrls[key]
    }
    formData.gallery.splice(index, 1)
  }
  
  const validateForm = () => {
    Object.keys(errors).forEach(key => delete errors[key])
    
    if (!formData.businessName.trim()) {
      errors.businessName = 'Името на бизнисот е задолжително'
    }
    
    if (!formData.description.trim()) {
      errors.description = 'Описот е задолжителен'
    }
    
    if (!formData.category) {
      errors.category = 'Категоријата е задолжителна'
    }
    
    if (!formData.location.city) {
      errors.city = 'Градот е задолжителен'
    }
    
    if (!formData.location.street.trim()) {
      errors.street = 'Улицата е задолжителна'
    }
    
    if (!formData.location.streetNumber.trim()) {
      errors.streetNumber = 'Бројот е задолжителен'
    }
  
    return Object.keys(errors).length === 0
  }
  
  const submitForm = () => {
    if (validateForm()) {
      console.log('Form submitted:', formData)
      alert('Бизнисот е успешно креиран!')
    } else {
      // Switch to the tab with errors
      if (errors.businessName || errors.description || errors.category) {
        activeTab.value = 'basic'
      } else if (errors.city || errors.street || errors.streetNumber) {
        activeTab.value = 'location'
      }
    }
  }
  
  const previewBusiness = () => {
    console.log('Preview business:', formData)
    alert('Preview функционалноста ќе биде имплементирана наскоро!')
  }
  
  // Cleanup object URLs when component is unmounted
  onUnmounted(() => {
    Object.values(imageUrls).forEach(url => {
      URL.revokeObjectURL(url)
    })
  })
  </script>