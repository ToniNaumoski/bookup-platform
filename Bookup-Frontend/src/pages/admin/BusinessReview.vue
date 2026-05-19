<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Header -->
      <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Админ Панел - Ревизија на Бизниси</h1>
            <p class="text-gray-600 mt-1">Инспектирајте и одобрувајте бизниси</p>
          </div>
          <div class="flex space-x-4">
            <button
              @click="loadPendingReviews"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Освежи
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-bold text-gray-900">Вкупно бизниси</h3>
          <p class="text-3xl font-bold text-blue-600">{{ stats.total_businesses }}</p>
        </div>
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-bold text-gray-900">Чекаат ревизија</h3>
          <p class="text-3xl font-bold text-yellow-600">{{ stats.pending_reviews }}</p>
        </div>
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-bold text-gray-900">Одобрени</h3>
          <p class="text-3xl font-bold text-green-600">{{ stats.approved }}</p>
        </div>
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-bold text-gray-900">Одбиени</h3>
          <p class="text-3xl font-bold text-red-600">{{ stats.rejected }}</p>
        </div>
      </div>

      <!-- Business Review Interface -->
      <div v-if="selectedBusiness" class="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-900">Ревизија: {{ selectedBusiness.name }}</h2>
          <button
            @click="closeReview"
            class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Затвори
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Business Details -->
          <div>
            <h3 class="text-lg font-bold text-gray-900 mb-4">Информации за бизнисот</h3>
            <div class="space-y-3">
              <div>
                <label class="block text-sm font-medium text-gray-700">Име</label>
                <input
                  v-model="reviewData.name"
                  type="text"
                  class="w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Опис</label>
                <textarea
                  v-model="reviewData.description"
                  rows="3"
                  class="w-full border border-gray-300 rounded-md px-3 py-2"
                ></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Категорија</label>
                <input
                  v-model="reviewData.main_category"
                  type="text"
                  class="w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Подкатегорија</label>
                <input
                  v-model="reviewData.sub_category"
                  type="text"
                  class="w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Град</label>
                  <input
                    v-model="reviewData.city"
                    type="text"
                    class="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Улица</label>
                  <input
                    v-model="reviewData.street"
                    type="text"
                    class="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Gallery Preview -->
          <div>
            <h3 class="text-lg font-bold text-gray-900 mb-4">Галерија</h3>
            <div v-if="selectedBusiness.gallery && selectedBusiness.gallery.length > 0" class="grid grid-cols-2 gap-3">
              <div
                v-for="(image, index) in selectedBusiness.gallery"
                :key="index"
                class="relative"
              >
                <img
                  :src="getImageUrl(image)"
                  :alt="`Image ${index + 1}`"
                  class="w-full h-24 object-cover rounded-lg border"
                />
              </div>
            </div>
            <div v-else class="text-center py-8 text-gray-500">
              <p>Нема слики</p>
            </div>
          </div>
        </div>

        <!-- Review Actions -->
        <div class="mt-6 border-t pt-6">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Акции за ревизија</h3>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- Approve -->
            <div class="border border-green-200 rounded-lg p-4">
              <h4 class="font-medium text-green-800 mb-2">Одобри бизнис</h4>
              <textarea
                v-model="reviewMessage.approve"
                placeholder="Порака за одобрување (опционално)"
                class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-3"
                rows="3"
              ></textarea>
              <button
                @click="submitReview('approve')"
                class="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Одобри
              </button>
            </div>

            <!-- Request Changes -->
            <div class="border border-yellow-200 rounded-lg p-4">
              <h4 class="font-medium text-yellow-800 mb-2">Барај промени</h4>
              <textarea
                v-model="reviewMessage.request_changes"
                placeholder="Наведи кои промени се потребни"
                class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-3"
                rows="3"
              ></textarea>
              <button
                @click="submitReview('request_changes')"
                class="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
              >
                Барај промени
              </button>
            </div>

            <!-- Reject -->
            <div class="border border-red-200 rounded-lg p-4">
              <h4 class="font-medium text-red-800 mb-2">Одбиј бизнис</h4>
              <textarea
                v-model="reviewMessage.reject"
                placeholder="Причина за одбивање"
                class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-3"
                rows="3"
              ></textarea>
              <button
                @click="submitReview('reject')"
                class="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Одбиј
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pending Reviews List -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-xl font-bold text-gray-900 mb-4">Бизниси кои чекаат ревизија</h2>

        <div v-if="pendingBusinesses.length === 0" class="text-center py-8 text-gray-500">
          <p>Нема бизниси кои чекаат ревизија</p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="business in pendingBusinesses"
            :key="business.id"
            class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
            @click="selectBusinessForReview(business)"
          >
            <div class="flex justify-between items-start">
              <div class="flex-1">
                <h3 class="font-medium text-gray-900">{{ business.name }}</h3>
                <p class="text-sm text-gray-600 mt-1">{{ business.description }}</p>
                <div class="flex items-center mt-2 space-x-4">
                  <span class="text-sm text-gray-500">
                    <strong>Категорија:</strong> {{ business.main_category }}
                  </span>
                  <span class="text-sm text-gray-500">
                    <strong>Локација:</strong> {{ business.city }}
                  </span>
                  <span class="text-sm text-gray-500">
                    <strong>Креиран:</strong> {{ formatDate(business.created_at) }}
                  </span>
                </div>
                <div class="mt-2">
                  <span class="text-sm text-gray-500">
                    <strong>Корисник:</strong> {{ business.user?.name }} ({{ business.user?.email }})
                  </span>
                </div>
              </div>
              <div class="ml-4">
                <span
                  :class="getStatusBadgeClass(business.review_status)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ getStatusText(business.review_status) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../api'

// Data
const pendingBusinesses = ref([])
const selectedBusiness = ref(null)
const stats = ref({
  total_businesses: 0,
  pending_reviews: 0,
  approved: 0,
  rejected: 0
})

const reviewData = ref({
  name: '',
  description: '',
  main_category: '',
  sub_category: '',
  city: '',
  street: ''
})

const reviewMessage = ref({
  approve: '',
  request_changes: '',
  reject: ''
})

// Methods
const loadPendingReviews = async () => {
  try {
    const response = await api.get('/admin/businesses/pending-reviews')
    pendingBusinesses.value = response.data.businesses

    // Calculate stats
    stats.value.total_businesses = response.data.businesses.length
    stats.value.pending_reviews = response.data.businesses.filter(b => b.review_status === 'pending').length
    stats.value.approved = response.data.businesses.filter(b => b.status === 'approved').length
    stats.value.rejected = response.data.businesses.filter(b => b.status === 'rejected').length
  } catch (error) {
    console.error('Error loading pending reviews:', error)
  }
}

const selectBusinessForReview = async (business) => {
  try {
    const response = await api.get(`/admin/businesses/${business.id}/review`)
    selectedBusiness.value = response.data.business

    // Populate review data
    reviewData.value = {
      name: selectedBusiness.value.name || '',
      description: selectedBusiness.value.description || '',
      main_category: selectedBusiness.value.main_category || '',
      sub_category: selectedBusiness.value.sub_category || '',
      city: selectedBusiness.value.city || '',
      street: selectedBusiness.value.street || ''
    }

    // Reset messages
    reviewMessage.value = {
      approve: '',
      request_changes: '',
      reject: ''
    }
  } catch (error) {
    console.error('Error loading business for review:', error)
  }
}

const closeReview = () => {
  selectedBusiness.value = null
  reviewData.value = {
    name: '',
    description: '',
    main_category: '',
    sub_category: '',
    city: '',
    street: ''
  }
}

const submitReview = async (action) => {
  if (!selectedBusiness.value) return

  try {
    const payload = {
      action,
      message: reviewMessage.value[action] || null,
      updated_fields: reviewData.value
    }

    await api.post(`/admin/businesses/${selectedBusiness.value.id}/review`, payload)

    alert('Ревизијата е успешно завршена!')
    closeReview()
    loadPendingReviews()
  } catch (error) {
    console.error('Error submitting review:', error)
    alert('Грешка при завршување на ревизијата')
  }
}

const getImageUrl = (imagePath) => {
  if (imagePath.startsWith('http')) {
    return imagePath
  }
  return `http://127.0.0.1:8000/storage/${imagePath}`
}

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'needs_revision':
      return 'bg-orange-100 text-orange-800'
    case 'approved':
      return 'bg-green-100 text-green-800'
    case 'rejected':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'pending':
      return 'Чека ревизија'
    case 'needs_revision':
      return 'Бара ревизија'
    case 'approved':
      return 'Одобрен'
    case 'rejected':
      return 'Одбиен'
    default:
      return status
  }
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Initialize
onMounted(() => {
  loadPendingReviews()
})
</script>
