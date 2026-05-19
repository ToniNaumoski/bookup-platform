<template>
    <div class="min-h-screen bg-gray-50 py-8">
      <!-- Full Page Loading -->
      <Loading v-if="isLoading" text="Се вчитуваат податоците..." />

      <!-- Main Content -->
      <div v-else class="max-w-5xl mx-auto px-4">

      <!-- Admin Messages - Collapsible Right Side Panel -->
      <div v-if="business && adminMessages.length > 0 && unreadMessagesCount > 0" class="fixed top-20 right-4 z-40">
        <!-- Collapsed State - Just Header -->
        <div v-if="!isMessagePanelOpen" class="bg-yellow-500 text-white rounded-lg shadow-lg p-3 cursor-pointer" @click="toggleMessagePanel">
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
              </svg>
              <span class="text-sm font-medium">{{ unreadMessagesCount }} непрочитани пораки од администратор</span>
            </div>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </div>

        <!-- Expanded State - Full Panel -->
        <div v-else class="w-96 max-h-screen overflow-y-auto bg-white rounded-lg shadow-lg border-2 border-yellow-300">
          <div class="p-4">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-bold text-gray-900 flex items-center">
                <svg class="w-5 h-5 text-yellow-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
                Важни Пораки од Администратор
              </h2>
              <button
                @click="toggleMessagePanel"
                class="text-gray-400 hover:text-gray-600"
                title="Затвори панел"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                </svg>
              </button>
            </div>

          <div class="space-y-3">
            <div
              v-for="(message, index) in adminMessages"
              :key="index"
              :class="[getMessageClass(message.type), isMessageRead(index) ? 'opacity-60' : '']"
              class="p-4 rounded-lg border-l-4 shadow-sm relative"
            >
              <div class="flex justify-between items-start mb-2">
                <span class="font-medium text-sm text-gray-700">{{ message.admin_name }}</span>
                <span class="text-xs text-gray-500">{{ formatMessageDate(message.created_at) }}</span>
              </div>

              <div class="mb-3">
                <p class="text-sm font-medium mb-1">{{ getMessageTitle(message.type) }}</p>
                <p class="text-sm leading-relaxed">{{ message.message }}</p>
              </div>

              <div v-if="message.type === 'request_changes'" class="flex space-x-2">
                <button
                  @click="editBusiness"
                  class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium"
                >
                  Направи промени
                </button>
                <button
                  @click="markMessageAsRead(index)"
                  class="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs"
                >
                  Означи како прочитано
                </button>
              </div>

              <div v-if="message.type === 'approve' && !isMessageRead(index)" class="flex justify-end">
                <button
                  @click="markMessageAsRead(index)"
                  class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-medium"
                >
                  Означи како прочитано
                </button>
              </div>

              <div v-if="message.type === 'reject'" class="mt-2">
                <p class="text-xs text-red-600 font-medium">Бизнисот е одбиен. Можете да го измените и повторно да го поднесете.</p>
              </div>

              <div v-if="message.type === 'approve'" class="mt-2">
                <p class="text-xs text-green-600 font-medium">Бизнисот е одобрен и сега е видлив на платформата!</p>
              </div>
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-gray-200">
            <button
              @click="dismissMessagePanel"
              class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded text-sm font-medium"
            >
              Затвори панел
            </button>
          </div>
          </div>
        </div>
      </div>



      <!-- Business Status Header -->
      <div v-if="business" class="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ business.name }}</h1>
            <p class="text-gray-600 mt-1">{{ business.description }}</p>
            <div class="flex items-center mt-2">
              <span class="text-sm text-gray-500 mr-4">
                <strong>Категорија:</strong> {{ business.main_category }} - {{ business.sub_category }}
              </span>
              <span class="text-sm text-gray-500 mr-4">
                <strong>Локација:</strong> {{ business.city }}, {{ business.street }} {{ business.street_number }}
              </span>
              <span
                :class="business.status === 'approved' ? 'text-green-600 bg-green-100' : business.review_status === 'needs_revision' ? 'text-orange-600 bg-orange-100' : 'text-yellow-600 bg-yellow-100'"
                class="px-2 py-1 rounded-full text-xs font-medium"
              >
                {{ getStatusText(business.status, business.review_status) }}
              </span>
            </div>
          </div>
          <div class="flex space-x-3">
            <button
              @click="refreshBusinessData"
              class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              title="Освежи податоци"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </button>
            <button
              @click="editBusiness"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Уреди бизнис
            </button>
            <button
              v-if="business.status === 'approved'"
              @click="viewPublicPage"
              class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Види јавна страница
            </button>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="flex border-b border-gray-300 mb-6">
        <button
          :class="activeTab === 'business' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'"
          class="px-4 py-2 font-medium"
          @click="activeTab = 'business'"
        >
          {{ business ? 'Уреди бизнис' : 'Креирај бизнис' }}
        </button>
        <button
          v-if="business"
          :class="activeTab === 'reservations' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'"
          class="px-4 py-2 font-medium"
          @click="activeTab = 'reservations'"
        >
          Резервации ({{ businessReservations.length }})
        </button>
        <button
          v-if="business"
          :class="activeTab === 'analytics' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'"
          class="px-4 py-2 font-medium"
          @click="activeTab = 'analytics'"
        >
          Статистики
        </button>
      </div>

      <!-- Tab content -->
      <div v-if="activeTab === 'business'">
        <CreateBusiness />
      </div>

      <div v-if="activeTab === 'reservations'">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold text-gray-900">Резервации</h2>
            <button
              v-if="business && business.status === 'approved'"
              @click="showCreateSlot = true"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              + Додај слободен термин
            </button>
          </div>

          <!-- Create Time Slot Form -->
          <div v-if="showCreateSlot" class="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Додај слободен термин</h3>
            <form @submit.prevent="createTimeSlot" class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Датум <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="newSlot.date"
                    type="date"
                    :min="new Date().toISOString().split('T')[0]"
                    :max="getMaxSelectableDate()"
                    placeholder="Изберете датум"
                    required
                    :class="[
                      'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2',
                      slotErrors.date ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
                    ]"
                  />
                  <p v-if="slotErrors.date" class="text-red-500 text-sm mt-1">{{ slotErrors.date }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Време <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="newSlot.time"
                    type="time"
                    placeholder="Изберете време"
                    required
                    :class="[
                      'w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2',
                      slotErrors.time ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
                    ]"
                  />
                  <p v-if="slotErrors.time" class="text-red-500 text-sm mt-1">{{ slotErrors.time }}</p>
                </div>
              </div>

              <div class="flex space-x-2">
                <button
                  type="submit"
                  :disabled="submittingSlot"
                  class="bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  <span v-if="submittingSlot">Додавање...</span>
                  <span v-else>Додај термин</span>
                </button>
                <button
                  type="button"
                  @click="showCreateSlot = false"
                  class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded text-sm"
                >
                  Откажи
                </button>
              </div>
            </form>
          </div>

          <!-- Filter Tabs -->
          <div class="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
            <button
              @click="activeReservationFilter = 'all'"
              :class="activeReservationFilter === 'all'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'"
              class="flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors"
            >
              Сите ({{ businessReservations.length }})
            </button>
            <button
              @click="activeReservationFilter = 'pending'"
              :class="activeReservationFilter === 'pending'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'"
              class="flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors"
            >
              Чекаат ({{ getFilteredReservations('pending').length }})
            </button>
            <button
              @click="activeReservationFilter = 'confirmed'"
              :class="activeReservationFilter === 'confirmed'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'"
              class="flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors"
            >
              Потврдени ({{ getFilteredReservations('confirmed').length }})
            </button>
            <button
              @click="activeReservationFilter = 'cancelled'"
              :class="activeReservationFilter === 'cancelled'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'"
              class="flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors"
            >
              Откажани ({{ getFilteredReservations('cancelled').length }})
            </button>
          </div>

          <div v-if="getFilteredReservations(activeReservationFilter).length === 0" class="text-center py-8 text-gray-500">
            <p v-if="activeReservationFilter === 'all'">Сеуште нема резервации за вашиот бизнис.</p>
            <p v-else-if="activeReservationFilter === 'pending'">Нема резервации кои чекаат потврда.</p>
            <p v-else-if="activeReservationFilter === 'confirmed'">Нема потврдени резервации.</p>
            <p v-else-if="activeReservationFilter === 'cancelled'">Нема откажани резервации.</p>
            <p v-if="business && business.status === 'approved' && activeReservationFilter === 'all'" class="text-sm mt-2">
              Можете да креирате тест резервација за да тестирате системот.
            </p>
          </div>
          <div v-else class="space-y-4">
            <div
              v-for="reservation in getFilteredReservations(activeReservationFilter)"
              :key="reservation.id"
              class="border border-gray-200 rounded-lg p-4"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <div class="flex items-center space-x-4 mb-2">
                    <h3 class="font-medium text-gray-900">{{ reservation.user.name }}</h3>
                    <span
                      :class="getStatusClass(reservation.status)"
                      class="px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {{ getStatusText(reservation.status) }}
                    </span>
                  </div>
                  <div class="text-sm text-gray-600 space-y-1">
                    <p><strong>Емаил:</strong> {{ reservation.user.email }}</p>
                    <p><strong>Телефон:</strong> {{ reservation.user.phone }}</p>
                    <p><strong>Датум:</strong> {{ formatDate(reservation.date) }} во {{ reservation.time }}</p>
                    <p v-if="reservation.status === 'confirmed'" class="text-green-600">
                      <strong>✓ Потврдена резервација</strong>
                    </p>
                    <p v-if="reservation.status === 'pending'" class="text-yellow-600">
                      <strong>⏳ Чека потврда</strong>
                    </p>
                    <p v-if="reservation.status === 'cancelled'" class="text-red-600">
                      <strong>✗ Откажана резервација</strong>
                    </p>
                  </div>
                </div>
                <div class="flex flex-col space-y-2">
                  <button
                    v-if="reservation.status === 'pending'"
                    @click="updateReservationStatus(reservation.id, 'confirmed')"
                    class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium"
                  >
                    Потврди
                  </button>
                  <button
                    v-if="reservation.status === 'pending'"
                    @click="updateReservationStatus(reservation.id, 'cancelled')"
                    class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm font-medium"
                  >
                    Откажи
                  </button>
                  <button
                    @click="deleteReservation(reservation.id)"
                    class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium"
                  >
                    Избриши
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'analytics'">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-2">Вкупно резервации</h3>
            <p class="text-3xl font-bold text-blue-600">{{ businessReservations.length }}</p>
          </div>
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-2">Потврдени резервации</h3>
            <p class="text-3xl font-bold text-green-600">
              {{ businessReservations.filter(r => r.status === 'confirmed').length }}
            </p>
          </div>
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-2">Просечна оцена</h3>
            <p class="text-3xl font-bold text-yellow-600">4.5</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth'
import api from '../../api'
import Loading from '../../components/Shared/Loading.vue'
import InlineLoader from '../../components/Shared/InlineLoader.vue'

const authStore = useAuthStore()

// Active tab state
const activeTab = ref('business')
const business = ref(null)
const businessReservations = ref([])
const router = useRouter()

// Loading state
const isLoading = ref(true)

// Message panel state
const isMessagePanelOpen = ref(false)
const readMessages = ref(new Set()) // Track which messages are marked as read

// Reservation filter state
const activeReservationFilter = ref('all')

// Time slot creation state
const showCreateSlot = ref(false)
const newSlot = ref({
  date: '',
  time: ''
})
const slotErrors = reactive({})
const submittingSlot = ref(false)

// Computed properties
const adminMessages = computed(() => {
  if (!business.value?.admin_messages) return []
  return Array.isArray(business.value.admin_messages)
    ? business.value.admin_messages
    : []
})

const unreadMessagesCount = computed(() => {
  return adminMessages.value.filter((_, index) => !isMessageRead(index)).length
})

// Import your components
import CreateBusiness from './CreateBusiness.vue'
import CreateReservations from './CreateReservations.vue'

// Methods
const editBusiness = () => {
  activeTab.value = 'business'
}

const viewPublicPage = () => {
  if (business.value) {
    router.push(`/business/${business.value.id}`)
  }
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getStatusClass = (status) => {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-800'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'cancelled':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusText = (status, reviewStatus = null) => {
  if (status === 'approved') return 'Одобрен'
  if (status === 'rejected') return 'Одбиен'
  if (status === 'pending') {
    if (reviewStatus === 'needs_revision') return 'Бара ревизија'
    return 'Чека одобрување'
  }
  return status
}

const getMessageClass = (type) => {
  switch (type) {
    case 'approve':
      return 'bg-green-50 border-green-400 text-green-800'
    case 'reject':
      return 'bg-red-50 border-red-400 text-red-800'
    case 'request_changes':
      return 'bg-yellow-50 border-yellow-400 text-yellow-800'
    case 'info':
      return 'bg-blue-50 border-blue-400 text-blue-800'
    case 'warning':
      return 'bg-orange-50 border-orange-400 text-orange-800'
    case 'error':
      return 'bg-red-50 border-red-400 text-red-800'
    default:
      return 'bg-gray-50 border-gray-400 text-gray-800'
  }
}

const formatMessageDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const updateReservationStatus = async (reservationId, status) => {
  try {
    // Map status to correct API endpoint
    const actionMap = {
      'confirmed': 'confirm',
      'cancelled': 'cancel'
    }

    const action = actionMap[status] || status
    await api.put(`/reservations/${reservationId}/${action}`)
    // Refresh reservations
    await loadBusinessReservations()
  } catch (error) {
    console.error('Error updating reservation status:', error)
    alert('Грешка при ажурирање на резервацијата')
  }
}

const deleteReservation = async (reservationId) => {
  if (!confirm('Дали сте сигурни дека сакате трајно да ја избришете оваа резервација?')) {
    return
  }

  try {
    await api.delete(`/reservations/${reservationId}`)
    alert('Резервацијата е успешно избришана!')
    // Refresh reservations
    await loadBusinessReservations()
  } catch (error) {
    console.error('Error deleting reservation:', error)
    alert('Грешка при бришење на резервацијата')
  }
}

const loadBusinessData = async () => {
  try {
    console.log('Loading business data...')
    console.log('Current user:', authStore.user)
    console.log('User role:', authStore.role)
    console.log('API Base URL: http://127.0.0.1:8000/api')

    // Check if user has business role
    if (authStore.role !== 'business') {
      console.error('User does not have business role. Current role:', authStore.role)
      alert('Оваа страница е само за бизнис корисници. Ве молиме најавете се со бизнис корисник.')
      return
    }

    // Add timeout to prevent hanging
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

    const response = await api.get('/business/form', {
      signal: controller.signal,
      timeout: 10000
    })

    clearTimeout(timeoutId)

    console.log('API Response:', response)
    console.log('Response data:', response.data)

    if (response.data.business) {
      business.value = response.data.business
      console.log('Business data loaded:', business.value)
      console.log('Business ID:', business.value.id)
      console.log('Admin messages:', business.value.admin_messages)

      // Initialize read messages from backend data
      if (business.value.read_messages && Array.isArray(business.value.read_messages)) {
        readMessages.value = new Set(business.value.read_messages)
        console.log('Read messages loaded:', business.value.read_messages)
      }

      // Load reservations (but don't let errors here break the main flow)
      try {
        await loadBusinessReservations()
      } catch (reservationsError) {
        console.error('Error loading reservations:', reservationsError)
        // Don't throw - reservations are secondary data
      }
    } else {
      console.log('No business found for user - user needs to create a business first')
      business.value = null
    }
  } catch (error) {
    console.error('Error loading business data:', error)
    console.error('Error response:', error.response)
    console.error('Error status:', error.response?.status)
    console.error('Error data:', error.response?.data)
    console.error('Error message:', error.message)

    // Check if it's a timeout or network error
    if (error.name === 'AbortError' || error.code === 'ECONNABORTED') {
      console.error('Request timed out or network error')
      alert('Времето за поврзување истече. Проверете дали серверот работи и обидете се повторно.')
    } else if (!error.response) {
      console.error('Network error - no response from server')
      alert('Не може да се поврзе со серверот. Проверете дали backend серверот работи.')
    } else {
      // Show user-friendly error message
      if (error.response?.status === 403) {
        console.error('403 Forbidden - User does not have business role')
        alert('Немате дозвола за пристап до оваа страница. Потребно е да се најавите како бизнис корисник.')
      } else if (error.response?.status === 401) {
        console.error('401 Unauthorized - Session expired')
        alert('Сесијата е истечена. Ве молиме најавете се повторно.')
      } else {
        console.error('Other error:', error.response?.data)
        alert('Грешка при вчитување на податоците. Ве молиме обидете се повторно.')
      }
    }

    // Re-throw error so it can be caught by the caller
    throw error
  }
}

const loadBusinessReservations = async () => {
  try {
    const response = await api.get('/reservations')

    if (response.data.is_business_owner) {
      // Business owner - show all reservations for their business
      businessReservations.value = response.data.reservations
    } else {
      // Regular user - show their own reservations
      businessReservations.value = response.data.reservations
    }

    console.log('Reservations loaded:', businessReservations.value)
  } catch (error) {
    console.error('Error loading reservations:', error)
  }
}

// Additional methods for message panel
const dismissMessagePanel = () => {
  // For now, just hide the panel (could be enhanced with localStorage later)
  console.log('Message panel dismissed')
}

const markMessageAsRead = async (index) => {
  try {
    const response = await api.post('/business/mark-message-read', {
      message_index: index
    })

    // Update local state
    readMessages.value.add(index)
    console.log('Message marked as read:', index)
    alert('Пораката е означена како прочитана!')
  } catch (error) {
    console.error('Error marking message as read:', error)
    alert('Грешка при означување на пораката како прочитана')
  }
}

const isMessageRead = (index) => {
  return readMessages.value.has(index)
}

const getMessageTitle = (type) => {
  switch (type) {
    case 'approve':
      return '🎉 Бизнисот е одобрен!'
    case 'reject':
      return '❌ Бизнисот е одбиен'
    case 'request_changes':
      return '🔄 Потребни се промени'
    case 'info':
      return 'ℹ️ Информација'
    case 'warning':
      return '⚠️ Предупредување'
    case 'error':
      return '🚫 Грешка'
    default:
      return '📬 Порака од администратор'
  }
}

const toggleMessagePanel = () => {
  isMessagePanelOpen.value = !isMessagePanelOpen.value
}

const createTimeSlot = async () => {
  // Clear previous errors
  Object.keys(slotErrors).forEach(key => {
    delete slotErrors[key]
  })

  // Validate form
  let hasErrors = false

  if (!newSlot.value.date) {
    slotErrors.date = 'Датумот е задолжителен'
    hasErrors = true
  }

  if (!newSlot.value.time) {
    slotErrors.time = 'Времето е задолжително'
    hasErrors = true
  }

  if (hasErrors) {
    alert('Ве молиме пополнете ги сите задолжителни полиња')
    return
  }

  submittingSlot.value = true

  try {
    console.log('Creating time slot:', {
      date: newSlot.value.date,
      time: newSlot.value.time
    })

    // For now, we'll create a reservation with status 'available' or similar
    // This is a placeholder - we might need to create a separate slots table
    const response = await api.post('/reservations', {
      date: newSlot.value.date,
      time: newSlot.value.time,
      // We might need to add a flag to indicate this is a slot, not a booking
    })

    console.log('Time slot created:', response.data)
    alert('Слободниот термин е успешно додаден!')
    showCreateSlot.value = false

    // Reset form
    newSlot.value = { date: '', time: '' }

    // Refresh reservations list
    await loadBusinessReservations()
  } catch (error) {
    console.error('Error creating time slot:', error)

    if (error.response?.data?.errors) {
      const serverErrors = error.response.data.errors
      for (const field in serverErrors) {
        slotErrors[field] = serverErrors[field][0]
      }
    } else if (error.response?.data?.message) {
      alert(error.response.data.message)
    } else {
      alert('Грешка при додавање на слободен термин')
    }
  } finally {
    submittingSlot.value = false
  }
}



const refreshBusinessData = async () => {
  console.log('Refreshing business data...')
  await loadBusinessData()
  alert('Податоците се освежени!')
}

const getFilteredReservations = (filter) => {
  if (!businessReservations.value) return []

  if (filter === 'all') {
    return businessReservations.value
  }

  return businessReservations.value.filter(reservation => reservation.status === filter)
}

const getMaxSelectableDate = () => {
  // Allow reservations up to 3 months in advance
  const maxDate = new Date()
  maxDate.setMonth(maxDate.getMonth() + 3)
  return maxDate.toISOString().split('T')[0]
}

// Initialize
  onMounted(async () => {
    try {
      await loadBusinessData()
    } catch (error) {
      console.error('Error initializing dashboard:', error)
      // Show error message to user
      if (error.response?.status === 401) {
        alert('Вашата сесија е истечена. Ве молиме најавете се повторно.')
      } else if (error.response?.status === 403) {
        alert('Немате дозвола за пристап до оваа страница.')
      } else {
        alert('Грешка при вчитување на податоците. Ве молиме обидете се повторно.')
      }
    } finally {
      // Always hide loading, even if there are errors
      isLoading.value = false
    }
  })
</script>

<style scoped>
/* Simple tab hover/focus effect */
button:hover {
  color: #1d4ed8;
}
</style>
