
  
  <template>
    <div class="min-h-screen bg-gray-50 py-8">
      <!-- Full Page Loading -->
      <Loading v-if="isLoading" text="Се вчитуваат податоците..." />

      <!-- Form Content -->
      <div v-else class="max-w-4xl mx-auto px-4">
        <!-- Header -->
        <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">
            {{ isEditing ? 'Уреди го твојот бизнис' : 'Креирај го твојот бизнис' }}
          </h1>
          <p class="text-gray-600">
            {{ isEditing ? 'Ажурирај ги податоците за твојот бизнис' : 'Пополнете ги податоците за да го направите видлив вашиот бизнис на rezerviraj.mk' }}
          </p>
          <div v-if="isEditing" class="mt-4 p-4 rounded-lg" :class="existingBusiness?.status === 'approved' ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'">
            <p :class="existingBusiness?.status === 'approved' ? 'text-green-800' : 'text-yellow-800'" class="text-sm">
              <strong>Статус:</strong>
              <span :class="existingBusiness?.status === 'approved' ? 'text-green-600 font-medium' : 'text-yellow-600 font-medium'">
                {{ existingBusiness?.status === 'approved' ? 'Одобрен' : 'Чека одобрување' }}
              </span>
            </p>
            <div v-if="existingBusiness?.status === 'approved'" class="mt-3 p-3 bg-white rounded border">
              <p class="text-green-700 text-sm font-medium mb-2">✅ Можете да уредувате:</p>
              <ul class="text-green-600 text-sm space-y-1">
                <li>• Слики за бизнисот</li>
                <li>• Краток опис</li>
                <li>• Работно време</li>
              </ul>
              <p class="text-red-600 text-sm font-medium mt-3 mb-2">❌ Не можете да менувате:</p>
              <ul class="text-red-500 text-sm space-y-1">
                <li>• Основни информации (име, категорија, локација)</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6 space-y-6">

          <!-- Basic Information -->
          <h2 class="text-xl font-bold text-gray-900">Основни информации</h2>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Име на бизнисот <span class="text-red-500">*</span></label>
            <input
              type="text"
              v-model="formData.businessName"
              placeholder="Внесете име на вашиот бизнис (пр. Кафе Центар)"
              :disabled="existingBusiness?.status === 'approved'"
              :class="[
                'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2',
                existingBusiness?.status === 'approved'
                  ? 'border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed'
                  : errors.businessName
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
              ]"
            />
            <p v-if="existingBusiness?.status === 'approved'" class="text-blue-600 text-sm mt-1">Ова поле не може да се промени по одобрувањето</p>
            <p v-if="errors.businessName" class="text-red-500 text-sm mt-1">{{ errors.businessName }}</p>
            <p class="text-gray-500 text-xs mt-1">Името треба да биде уникатно и да го опишува вашиот бизнис</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Краток опис <span class="text-red-500">*</span></label>
            <textarea
              v-model="formData.description"
              rows="4"
              placeholder="Опишете го вашиот бизнис во неколку реченици. Што услуги нудите? Кои се вашите предности? (минимум 50 карактери)"
              :class="[
                'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2',
                errors.description ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
              ]"
            ></textarea>
            <p v-if="errors.description" class="text-red-500 text-sm mt-1">{{ errors.description }}</p>
            <p class="text-gray-500 text-xs mt-1">Описот треба да биде информативен и да ги привлече клиентите</p>
          </div>

                 <!-- Media -->
                 <h2 class="text-xl font-bold text-gray-900 mt-6">Слики за бизнисот</h2>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Слики за бизнисот <span class="text-red-500">*</span>
            </label>
            <p class="text-gray-600 text-sm mb-3">
              Додајте слики од вашиот бизнис за да изгледа атрактивно на платформата. Можете да додадете до 10 слики.
            </p>
            <p v-if="errors.gallery" class="text-red-500 text-sm mt-1">{{ errors.gallery }}</p>
          </div>

          <!-- Cover Image
          <div v-if="formData.mediaType==='cover'" class="mt-4">

            <input ref="coverInput" type="file" accept="image/*" class="hidden" @change="handleCoverUpload"/>
            <button @click="$refs.coverInput.click()" class="bg-blue-600 text-white px-4 py-2 rounded-md mt-2">Избери cover слика</button>

        </div>
            <div v-if="formData.mediaType==='cover' && formData.coverImage.length > 0" class="relative inline-block mb-4">
              <img :src="getImagePreview(formData.coverImage[0])" class="w-full max-w-md h-48 object-cover rounded-lg border"/>
              <button @click="removeCoverImage" class="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full">x</button>
            </div> -->

          <!-- Gallery -->
          <div class="mt-4">
            <input ref="galleryInput" type="file" multiple accept="image/*" class="hidden" @change="handleGalleryUpload"/>
            <button @click="$refs.galleryInput.click()" class="bg-green-600 text-white px-4 py-2 rounded-md">Додај слики ({{ formData.gallery.length }}/10)</button>
            <div v-if="formData.gallery.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-2">
              <div v-for="(file,index) in formData.gallery" :key="index" class="relative group">
                <img :src="getImagePreview(file)" class="w-full h-32 object-cover rounded-lg border"/>
                <button @click="removeGalleryImage(index)" class="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100">x</button>
              </div>
            </div>
          </div>

          <!-- <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Категорија <span class="text-red-500">*</span></label>
            <select v-model="formData.category" class="w-full border border-gray-300 rounded-md px-3 py-2">
              <option value="">Избери категорија</option>
              <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
            <p v-if="errors.category" class="text-red-500 text-sm mt-1">{{ errors.category }}</p>
          </div> -->

          <div class="space-y-4">
  <!-- Главна категорија -->
  <!-- <div>
    <label class="block text-sm font-medium text-gray-700 mb-2">
      Главна категорија <span class="text-red-500">*</span>
    </label>
    <select v-model="formData.mainCategory" @change="formData.subCategory=''" class="w-full border border-gray-300 rounded-md px-3 py-2">
      <option value="">Избери главна категорија</option>
  <option v-for="main in categories" :key="main.id" :value="main.name">
    {{ main.name }}
  </option>
    </select>
    <p v-if="errors.mainCategory" class="text-red-500 text-sm mt-1">{{ errors.mainCategory }}</p>
  </div>


  <div v-if="formData.mainCategory">
    <label class="block text-sm font-medium text-gray-700 mb-2">
      Подкатегорија <span class="text-red-500">*</span>
    </label>
    <select v-model="formData.subCategory" class="w-full border border-gray-300 rounded-md px-3 py-2">
      <option value="">Избери подкатегорија</option>
  <option
    v-for="sub in categories.find(c => c.id === formData.mainCategory).children"
    :key="sub.id"
    :value="sub.id"
  >
    {{ sub.name }}
  </option>    </select>
    <p v-if="errors.subCategory" class="text-red-500 text-sm mt-1">{{ errors.subCategory }}</p>
  </div> -->
  <!-- Main category -->
<!-- Main category -->
<div>
  <label class="block text-sm font-medium text-gray-700 mb-2">
    Главна категорија <span class="text-red-500">*</span>
  </label>
  <select
    v-model="formData.mainCategory"
    @change="formData.subCategory=''"
    :disabled="existingBusiness?.status === 'approved'"
    :class="existingBusiness?.status === 'approved' ? 'w-full border border-gray-200 rounded-md px-3 py-2 bg-gray-50 text-gray-500 cursor-not-allowed' : 'w-full border border-gray-300 rounded-md px-3 py-2'"
  >
    <option value="">Избери главна категорија</option>
    <option v-for="main in categories" :key="main.id" :value="main.name">
      {{ main.name }}
    </option>
  </select>
  <p v-if="existingBusiness?.status === 'approved'" class="text-blue-600 text-sm mt-1">Ова поле не може да се промени по одобрувањето</p>
  <p v-if="errors.mainCategory" class="text-red-500 text-sm mt-1">{{ errors.mainCategory }}</p>
</div>

<!-- Подкатегорија -->
<div v-if="formData.mainCategory">
  <label class="block text-sm font-medium text-gray-700 mb-2">
    Подкатегорија <span class="text-red-500">*</span>
  </label>
  <select
    v-model="formData.subCategory"
    :disabled="existingBusiness?.status === 'approved'"
    :class="existingBusiness?.status === 'approved' ? 'w-full border border-gray-200 rounded-md px-3 py-2 bg-gray-50 text-gray-500 cursor-not-allowed' : 'w-full border border-gray-300 rounded-md px-3 py-2'"
  >
    <option value="">Избери подкатегорија</option>
    <option
      v-for="sub in categories.find(c => c.name === formData.mainCategory)?.children || []"
      :key="sub.id || sub"
      :value="sub.name || sub"
    >
      {{ sub.name || sub }}
    </option>
  </select>
  <p v-if="existingBusiness?.status === 'approved'" class="text-blue-600 text-sm mt-1">Ова поле не може да се промени по одобрувањето</p>
  <p v-if="errors.subCategory" class="text-red-500 text-sm mt-1">{{ errors.subCategory }}</p>
</div>

</div>


          <!-- Location -->
          <h2 class="text-xl font-bold text-gray-900 mt-6">Локација</h2>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Град <span class="text-red-500">*</span></label>
            <select
              v-model="formData.location.city"
              :disabled="existingBusiness?.status === 'approved'"
              :class="existingBusiness?.status === 'approved' ? 'w-full border border-gray-200 rounded-md px-3 py-2 bg-gray-50 text-gray-500 cursor-not-allowed' : 'w-full border border-gray-300 rounded-md px-3 py-2'"
            >
              <option value="">Избери град</option>
              <option v-for="city in cities" :key="city" :value="city.name">{{ city.name }}</option>
            </select>
            <p v-if="existingBusiness?.status === 'approved'" class="text-blue-600 text-sm mt-1">Ова поле не може да се промени по одобрувањето</p>
            <p v-if="errors.city" class="text-red-500 text-sm mt-1">{{ errors.city }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Улица <span class="text-red-500">*</span></label>
            <input
              type="text"
              v-model="formData.location.street"
              placeholder="Внесете име на улица (пр. Маршал Тито)"
              :disabled="existingBusiness?.status === 'approved'"
              :class="[
                'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2',
                existingBusiness?.status === 'approved'
                  ? 'border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed'
                  : errors.street
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
              ]"
            />
            <p v-if="existingBusiness?.status === 'approved'" class="text-blue-600 text-sm mt-1">Ова поле не може да се промени по одобрувањето</p>
            <p v-if="errors.street" class="text-red-500 text-sm mt-1">{{ errors.street }}</p>
            <p class="text-gray-500 text-xs mt-1">Внесете го целото име на улицата</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Број <span class="text-red-500">*</span></label>
            <input
              type="text"
              v-model="formData.location.streetNumber"
              placeholder="Внесете број на улица (пр. 15, 15а, 15/2)"
              :disabled="existingBusiness?.status === 'approved'"
              :class="[
                'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2',
                existingBusiness?.status === 'approved'
                  ? 'border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed'
                  : errors.streetNumber
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
              ]"
            />
            <p v-if="existingBusiness?.status === 'approved'" class="text-blue-600 text-sm mt-1">Ова поле не може да се промени по одобрувањето</p>
            <p v-if="errors.streetNumber" class="text-red-500 text-sm mt-1">{{ errors.streetNumber }}</p>
            <p class="text-gray-500 text-xs mt-1">Внесете го бројот на улицата со букви ако има</p>
          </div>

          <!-- Full Address Preview -->
          <div v-if="formData.location.city || formData.location.street || formData.location.streetNumber" class="bg-gray-50 p-4 rounded-lg">
            <h4 class="text-sm font-medium text-gray-700 mb-2">Целосна адреса:</h4>
            <p class="text-gray-900">{{ [formData.location.street, formData.location.streetNumber].filter(Boolean).join(' ') }}<span v-if="formData.location.city">, {{ formData.location.city }}</span></p>
          </div>

          <!-- Working Hours -->
          <h2 class="text-xl font-bold text-gray-900 mt-6">Работно време</h2>
          <div v-for="(dayName, day) in days" :key="day" class="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
            <div class="w-24 text-sm font-medium text-gray-700">{{ dayName }}</div>
            <div class="flex items-center space-x-2">
              <input type="checkbox" v-model="formData.workingHours[day].closed" class="rounded border-gray-300 text-blue-600"/>
              <label class="text-sm text-gray-600">Затворено</label>
            </div>
            <template v-if="!formData.workingHours[day].closed">
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-600">од</span>
                <input type="time" v-model="formData.workingHours[day].open" class="border border-gray-300 rounded px-2 py-1 text-sm"/>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-600">до</span>
                <input type="time" v-model="formData.workingHours[day].close" class="border border-gray-300 rounded px-2 py-1 text-sm"/>
              </div>
            </template>
          </div>



          <!-- Actions -->
          <div class="flex justify-between pt-6 border-t border-gray-200 mt-8">
            <button @click="previewBusiness" class="bg-gray-600 text-white px-6 py-2 rounded-md">Преглед</button>
            <button @click="submitForm" :disabled="isSubmitting" class="bg-blue-600 hover:bg-blue-600 disabled:bg-blue-300 text-white px-6 py-2 rounded-md flex items-center gap-2">
              <span v-if="isSubmitting">Се зачувува...</span>
              <span v-else>Зачувај бизнис</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  </template>

  <script setup>
  import { reactive, ref, onUnmounted, onMounted } from 'vue'
  import api from "../../api/";
  import Loading from '../../components/Shared/Loading.vue'
  import InlineLoader from '../../components/Shared/InlineLoader.vue'

  const isLoading = ref(true)
  const isSubmitting = ref(false)

  const formData = reactive({
    businessName: '',
    description: '',
    category: '',
    mainCategory: '',
    subCategory: '',
    location: { city:'', street:'', streetNumber:'' },
    workingHours: {
      monday: {open:'09:00',close:'17:00',closed:false},
      tuesday: {open:'09:00',close:'17:00',closed:false},
      wednesday: {open:'09:00',close:'17:00',closed:false},
      thursday: {open:'09:00',close:'17:00',closed:false},
      friday: {open:'09:00',close:'17:00',closed:false},
      saturday: {open:'09:00',close:'15:00',closed:false},
      sunday: {open:'',close:'',closed:true}
    },
    mediaType: 'cover',
    coverImage: [],
    gallery: []
  })

  const existingBusiness = ref(null)
  const isEditing = ref(false)
  
  const errors = reactive({})
  const imageUrls = reactive({})

const categories = ref([])

//   const categories = [
//   {
//     name: 'Убавина и здравје',
//     subcategories: [
//       'Берберница',
//       'Женски салон',
//       'Козметички салон',
//       'Фризер',
//       'Фитнес центар',
//       'Спа центар',
//       'Масажа',
//       'Стоматолог',
//       'Ветеринар'
//     ]
//   },
//   {
//     name: 'Транспорт и возила',
//     subcategories: [
//       'Автомеханичар',
//       'Такси услуги',
//       'Автобуски превоз'
//     ]
//   },
//   {
//     name: 'Храна и угостителство',
//     subcategories: [
//       'Ресторан',
//       'Кафуле',
//       'Пекара',
//       'Бар'
//     ]
//   },
//   {
//     name: 'Мајсторски и технички услуги',
//     subcategories: [
//       'Мајсторски услуги',
//       'Водоводџија',
//       'Електричар',
//       'Климатици и греење',
//       'Поправка на апарати',
//       'Трговија со алати',
//       'Дрвени работи',
//       'Метални работи',
//       'Сантехника',
//       'Стапарски услуги',
//       'Зидарски услуги',
//       'Фасадни работи'
//     ]
//   },
//   {
//     name: 'Услуги за домување и недвижности',
//     subcategories: [
//       'Надзор и обезбедување',
//       'Чистење и хигиена',
//       'Декорација и ентериер',
//       'Непокретности'
//     ]
//   },
//   {
//     name: 'Образование и забава',
//     subcategories: [
//       'Образование и курсеви',
//       'Детска забава',
//       'Туристички услуги'
//     ]
//   },
//   {
//     name: 'Freelance / дигитални услуги',
//     subcategories: [
//       'Freelance',
//       'Дизајн',
//       'Програмирање',
//       'Маркетинг',
//       'Копирајтинг'
//     ]
//   },
//   {
//     name: 'Друго',
//     subcategories: [
//       'Друго'
//     ]
//   }
// ];

  
//  const categories = ['Берберница','Женски салон','Козметички салон','Фитнес центар','Спа центар','Масажа','Стоматолог','Ветеринар','Автомеханичар','Друго']
const cities = ref([]) // ref namesto reactive

  const days = {monday:'Понеделник',tuesday:'Вторник',wednesday:'Среда',thursday:'Четврток',friday:'Петок',saturday:'Сабота',sunday:'Недела'}
  
  const getImagePreview = (file) => {
    // If it's a File object (newly uploaded)
    if (file instanceof File) {
      const key = `${file.name}-${file.size}`
      if(imageUrls[key]) return imageUrls[key]
      const url = URL.createObjectURL(file)
      imageUrls[key] = url
      return url
    }

    // If it's a string (existing image URL/path from server)
    if (typeof file === 'string') {
      // If it's already a full URL, return as is
      if (file.startsWith('http://') || file.startsWith('https://')) {
        return file
      }

      // If it's a relative path, prepend the backend URL
      if (file.startsWith('/')) {
        return `http://127.0.0.1:8000${file}`
      }

      // If it's a storage path, construct full URL
      return `http://127.0.0.1:8000/storage/${file}`
    }

    return ''
  }
  
  const handleCoverUpload = (e) => {
    const files = Array.from(e.target.files)
    if(files.length) formData.coverImage=[files[0]]
    e.target.value=''
  }
  
  const removeCoverImage = () => {
    if(formData.coverImage[0]){
      const key = `${formData.coverImage[0].name}-${formData.coverImage[0].size}`
      if(imageUrls[key]) { URL.revokeObjectURL(imageUrls[key]); delete imageUrls[key] }
    }
    formData.coverImage=[]
  }
  
//   const handleGalleryUpload = (e) => {
//     const files = Array.from(e.target.files)
//     const remaining = 1 - formData.gallery.length
//     if(files.length> remaining){ alert(`Можеш да додадеш уште ${remaining} слики`); return }
//     formData.gallery.push(...files)
//     e.target.value=''
//   }
const handleGalleryUpload = (e) => {
  const files = Array.from(e.target.files)
  const maxFiles = 10

  // Count only new File objects (not existing image URLs)
  const currentFileCount = formData.gallery.filter(item => item instanceof File).length
  const totalCurrentImages = formData.gallery.length
  const remaining = maxFiles - totalCurrentImages

  if (remaining <= 0) {
    alert(`Достигнат е максималниот број на слики (${maxFiles}). Не можете да додадете повеќе слики.`)
    e.target.value = ''
    return
  }

  if (files.length > remaining) {
    alert(`Можете да додадете уште ${remaining} слика(и). Ќе бидат додадени првите ${remaining} слики од избраните.`)
  }

  const filesToAdd = files.slice(0, remaining)

  // Add new files to the gallery (existing images will be preserved)
  formData.gallery.push(...filesToAdd)

  e.target.value = ''
}
  
  const removeGalleryImage = (index) => {
    const file = formData.gallery[index]
    const key = `${file.name}-${file.size}`
    if(imageUrls[key]) { URL.revokeObjectURL(imageUrls[key]); delete imageUrls[key] }
    formData.gallery.splice(index,1)
  }
  
  const validateForm = () => {
    Object.keys(errors).forEach(k=>delete errors[k])

    // Business Name Validation
    if(!formData.businessName.trim()) {
      errors.businessName='Името на бизнисот е задолжително поле'
    } else if(formData.businessName.trim().length < 3) {
      errors.businessName='Името мора да има барем 3 карактери'
    } else if(formData.businessName.trim().length > 100) {
      errors.businessName='Името не може да има повеќе од 100 карактери'
    }

    // Description Validation
    if(!formData.description.trim()) {
      errors.description='Описот на бизнисот е задолжителен'
    } else if(formData.description.trim().length < 50) {
      errors.description='Описот мора да има барем 50 карактери'
    } else if(formData.description.trim().length > 1000) {
      errors.description='Описот не може да има повеќе од 1000 карактери'
    }

    // Gallery Validation
    if (!isEditing.value && formData.gallery.length < 1) {
      errors.gallery = 'Обавезно додадете барем една слика од вашиот бизнис'
    }

    // Category Validation
    if(!formData.mainCategory) {
      errors.mainCategory='Изберете главна категорија за вашиот бизнис'
    }

    if(!formData.subCategory) {
      errors.subCategory='Изберете подкатегорија за вашиот бизнис'
    }

    // Location Validation
    if(!formData.location.city) {
      errors.city='Изберете град каде се наоѓа вашиот бизнис'
    }

    if(!formData.location.street.trim()) {
      errors.street='Улицата е задолжително поле'
    } else if(formData.location.street.trim().length < 2) {
      errors.street='Името на улицата мора да има барем 2 карактери'
    } else if(formData.location.street.trim().length > 100) {
      errors.street='Името на улицата не може да има повеќе од 100 карактери'
    }

    if(!formData.location.streetNumber.trim()) {
      errors.streetNumber='Бројот на улицата е задолжителен'
    } else if(formData.location.streetNumber.trim().length < 1) {
      errors.streetNumber='Бројот на улицата мора да има барем 1 карактер'
    } else if(formData.location.streetNumber.trim().length > 10) {
      errors.streetNumber='Бројот на улицата не може да има повеќе од 10 карактери'
    }

    return Object.keys(errors).length===0
  }
  
  const submitForm = async () => {
    if (!validateForm()) {
      alert('Пополнете ги задолжителните полиња')
      return
    }

    isSubmitting.value = true

    try {
      const formDataToSend = new FormData();

      // Append normal fields
      formDataToSend.append('name', formData.businessName);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('main_category', formData.mainCategory);
      formDataToSend.append('sub_category', formData.subCategory);

      // Append nested location fields
      formDataToSend.append('city', formData.location.city);
      formDataToSend.append('street', formData.location.street);
      formDataToSend.append('street_number', formData.location.streetNumber);

      // Serialize working hours object
      formDataToSend.append('working_hours', JSON.stringify(formData.workingHours));

      // Get existing images (URLs) and new files separately
      const existingImages = formData.gallery.filter(item => typeof item === 'string');
      const newGalleryFiles = formData.gallery.filter(file => file instanceof File);

      // Send existing images as a separate field
      if (existingImages.length > 0) {
        formDataToSend.append('existing_gallery', JSON.stringify(existingImages));
      }

      // Send new files
      if (newGalleryFiles.length > 0) {
        newGalleryFiles.forEach((file, index) => {
          formDataToSend.append(`gallery[${index}]`, file);
        });
      }

      console.log('Form data to send:');
      for (let pair of formDataToSend.entries()) {
        console.log(pair[0], pair[1]);
      }

      const response = await api.post("/business/create", formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      console.log('Success:', response.data);
      alert('Бизнисот е успешно зачуван!');

      // Refresh the page to show updated data
      window.location.reload();

    } catch (error) {
      console.error('Error:', error);
      if (error.response && error.response.status === 422) {
        const serverErrors = error.response.data.errors;
        // Clear previous errors
        Object.keys(errors).forEach(key => {
          if (key !== 'gallery') { // Keep gallery error if it's about validation
            delete errors[key];
          }
        });

        // Set new errors
        for (const field in serverErrors) {
          errors[field] = serverErrors[field][0];
        }
      } else {
        alert('Грешка при зачувување на бизнисот. Обидете се повторно.');
      }
    } finally {
      isSubmitting.value = false
    }
  }
  
  const previewBusiness = () => { console.log('Preview',formData); alert('Preview функционалност ќе биде наскоро!') }

  // Load existing business data into form
  const loadExistingBusiness = (business) => {
    existingBusiness.value = business
    isEditing.value = true

    // Populate form with existing data
    formData.businessName = business.name || ''
    formData.description = business.description || ''
    formData.mainCategory = business.main_category || ''
    formData.subCategory = business.sub_category || ''
    formData.location.city = business.city || ''
    formData.location.street = business.street || ''
    formData.location.streetNumber = business.street_number || ''

    // Load working hours
    if (business.working_hours) {
      try {
        const workingHours = typeof business.working_hours === 'string'
          ? JSON.parse(business.working_hours)
          : business.working_hours

        formData.workingHours = { ...formData.workingHours, ...workingHours }
      } catch (error) {
        console.error('Error parsing working hours:', error)
      }
    }

    // Load gallery images (existing images from server)
    if (business.gallery) {
      try {
        const galleryImages = typeof business.gallery === 'string'
          ? JSON.parse(business.gallery)
          : business.gallery

        // For existing images, we'll store them as URLs
        formData.gallery = galleryImages || []
      } catch (error) {
        console.error('Error parsing gallery:', error)
        formData.gallery = []
      }
    }
  }

  onMounted(async ()=>{
    try {
      const response = await api.get("/business/form")
      console.log(response.data)

      cities.value = response.data.cities || []
      categories.value = response.data.categories || []

      // If business exists, load its data
      if (response.data.business) {
        loadExistingBusiness(response.data.business)
      }

      console.log('Cities:', cities.value)
      console.log('Categories:', categories.value)
    } catch (error) {
      console.error("Error loading form data:", error);

      // Handle different error types
      if (error.response?.status === 401) {
        alert('Вашата сесија е истечена. Ве молиме најавете се повторно.')
      } else if (error.response?.status === 403) {
        alert('Немате дозвола за пристап до оваа страница.')
      } else if (error.response?.status === 422) {
        const serverErrors = error.response.data.errors;
        for (const field in serverErrors) {
          errors[field] = serverErrors[field][0];
        }
      } else if (error.name === 'AbortError' || error.code === 'ECONNABORTED') {
        alert('Времето за поврзување истече. Проверете дали серверот работи.')
      } else if (!error.response) {
        alert('Не може да се поврзе со серверот. Проверете дали backend серверот работи.')
      } else {
        alert('Грешка при вчитување на податоците. Ве молиме обидете се повторно.')
      }
    } finally {
      // Always hide loading, even if there are errors
      isLoading.value = false
    }
  })
  onUnmounted(()=>{ Object.values(imageUrls).forEach(url=>URL.revokeObjectURL(url)) })
  </script>
