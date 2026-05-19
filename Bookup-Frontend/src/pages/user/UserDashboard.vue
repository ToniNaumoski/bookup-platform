<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">User Dashboard</h1>
            <p class="text-gray-600">Welcome back, {{ authStore.user?.name }}</p>
          </div>
          <div class="flex space-x-4">
            <button
              @click="$router.push('/')"
              class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Browse Businesses
            </button>
            <button
              @click="logout"
              class="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white shadow rounded-lg">
        <div class="border-b border-gray-200">
          <nav class="-mb-px flex space-x-8 px-6">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm'
              ]"
            >
              {{ tab.name }}
            </button>
          </nav>
        </div>

        <!-- Tab Content -->
        <div class="p-6">
          <!-- Profile Tab -->
          <div v-if="activeTab === 'profile'">
            <div class="max-w-md">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Profile Information</h3>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Name</label>
                  <p class="mt-1 text-sm text-gray-900">{{ authStore.user?.name }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Email</label>
                  <p class="mt-1 text-sm text-gray-900">{{ authStore.user?.email }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Phone</label>
                  <p class="mt-1 text-sm text-gray-900">{{ authStore.user?.phone }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Reservations Tab -->
          <div v-if="activeTab === 'reservations'">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-lg font-medium text-gray-900">My Reservations</h3>
              <button
                @click="loadReservations"
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
              >
                Refresh
              </button>
            </div>

            <div v-if="loading" class="text-center py-8">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p class="text-gray-600 mt-2">Loading reservations...</p>
            </div>

            <div v-else-if="reservations.length === 0" class="text-center py-8">
              <p class="text-gray-600">You don't have any reservations yet.</p>
              <button
                @click="$router.push('/')"
                class="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
              >
                Browse Businesses
              </button>
            </div>

            <div v-else class="space-y-4">
              <div
                v-for="reservation in reservations"
                :key="reservation.id"
                class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
              >
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <h4 class="font-medium text-gray-900">{{ reservation.business?.name }}</h4>
                    <div class="mt-2 space-y-1">
                      <p class="text-sm text-gray-600">
                        <strong>Date:</strong> {{ formatDate(reservation.date) }}
                      </p>
                      <p class="text-sm text-gray-600">
                        <strong>Time:</strong> {{ reservation.time }}
                      </p>
                      <p class="text-sm text-gray-600">
                        <strong>Status:</strong>
                        <span :class="getStatusBadgeClass(reservation.status)">
                          {{ reservation.status }}
                        </span>
                      </p>
                      <!-- Pending reservation message -->
                      <div v-if="reservation.status === 'pending'" class="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                        <div class="flex items-start">
                          <svg class="w-5 h-5 text-yellow-400 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                          </svg>
                          <div>
                            <p class="text-sm font-medium text-yellow-800">Waiting for Business Approval</p>
                            <p class="text-sm text-yellow-700 mt-1">
                              Your reservation request has been sent to {{ reservation.business?.name }}.
                              The business owner will confirm or reject your reservation.
                              You will receive a notification once they respond.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="ml-4 flex flex-col space-y-2">
                    <!-- Debug info -->
                    <div class="text-xs text-gray-500 mb-2">
                      ID: {{ reservation.id }} | Status: {{ reservation.status }}
                    </div>

                    <button
                      v-if="reservation.status === 'pending' || reservation.status === 'confirmed'"
                      @click="cancelReservation(reservation.id)"
                      class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm transition-colors"
                    >
                      Откажи
                    </button>
                    <button
                      @click="deleteReservation(reservation.id)"
                      class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                    >
                      Избриши
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Messages Tab -->
          <div v-if="activeTab === 'messages'">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-lg font-medium text-gray-900">Admin Messages</h3>
              <button
                @click="loadMessages"
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
              >
                Refresh
              </button>
            </div>

            <div v-if="messagesLoading" class="text-center py-8">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p class="text-gray-600 mt-2">Loading messages...</p>
            </div>

            <div v-else-if="messages.length === 0" class="text-center py-8">
              <p class="text-gray-600">You don't have any messages from admin yet.</p>
            </div>

            <div v-else class="space-y-4">
              <div
                v-for="message in messages"
                :key="message.created_at"
                :class="[
                  'border rounded-lg p-4',
                  message.type === 'error' ? 'border-red-200 bg-red-50' :
                  message.type === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                  'border-blue-200 bg-blue-50'
                ]"
              >
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <div class="flex items-center space-x-2 mb-2">
                      <span :class="getMessageIconClass(message.type)" class="text-sm">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path v-if="message.type === 'error'" fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
                          <path v-else-if="message.type === 'warning'" fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                          <path v-else fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                        </svg>
                      </span>
                      <span :class="getMessageTypeClass(message.type)" class="text-xs font-medium uppercase tracking-wide">
                        {{ message.type }}
                      </span>
                      <span class="text-xs text-gray-500">
                        {{ formatDate(message.created_at) }}
                      </span>
                    </div>
                    <p class="text-sm text-gray-900">{{ message.message }}</p>
                    <p class="text-xs text-gray-600 mt-1">From: {{ message.admin_name }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Settings Tab -->
          <div v-if="activeTab === 'settings'">
            <div class="max-w-md">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Account Settings</h3>
              <p class="text-gray-600">Settings functionality coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Notification Container -->
    <div class="fixed top-4 right-4 z-50 space-y-2">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        :class="[
          'max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden',
          notification.type === 'success' ? 'border-l-4 border-green-400' :
          notification.type === 'error' ? 'border-l-4 border-red-400' : 'border-l-4 border-blue-400'
        ]"
      >
        <div class="p-4">
          <div class="flex items-start">
            <div class="flex-shrink-0">
              <svg v-if="notification.type === 'success'" class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg v-else-if="notification.type === 'error'" class="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg v-else class="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-3 w-0 flex-1 pt-0.5">
              <p class="text-sm font-medium text-gray-900">{{ notification.title }}</p>
              <p class="mt-1 text-sm text-gray-500">{{ notification.message }}</p>
            </div>
            <div class="ml-4 flex-shrink-0 flex">
              <button @click="removeNotification(notification.id)" class="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <span class="sr-only">Close</span>
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth'
import api from '../../api'

const router = useRouter()
const authStore = useAuthStore()

const activeTab = ref('reservations')
const reservations = ref([])
const messages = ref([])
const loading = ref(false)
const messagesLoading = ref(false)
const notifications = ref([])

const tabs = [
  { id: 'profile', name: 'Profile' },
  { id: 'reservations', name: 'Reservations' },
  { id: 'messages', name: 'Messages' },
  { id: 'settings', name: 'Settings' }
]

onMounted(() => {
  loadReservations()
})

// Watch for tab changes and load messages when Messages tab is selected
watch(activeTab, (newTab) => {
  if (newTab === 'messages' && messages.value.length === 0) {
    loadMessages()
  }
})

const loadReservations = async () => {
  try {
    loading.value = true
    const response = await api.get('/reservations')
    // Show all reservations (active and cancelled) for the user
    reservations.value = response.data.reservations || response.data
  } catch (error) {
    console.error('Error loading reservations:', error)
    addNotification('error', 'Error', 'Failed to load reservations')
  } finally {
    loading.value = false
  }
}

const cancelReservation = async (reservationId) => {
  if (!confirm('Дали сте сигурни дека сакате да ја откажете оваа резервација?')) {
    return
  }

  try {
    await api.put(`/reservations/${reservationId}/cancel`)
    addNotification('success', 'Резервација Откажана', 'Вашата резервација е успешно откажана!')
    await loadReservations()
  } catch (error) {
    console.error('Error cancelling reservation:', error)
    addNotification('error', 'Грешка', 'Неуспешно откажување на резервацијата')
  }
}

const deleteReservation = async (reservationId) => {
  if (!confirm('Дали сте сигурни дека сакате трајно да ја избришете оваа резервација?')) {
    return
  }

  try {
    await api.delete(`/reservations/${reservationId}`)
    addNotification('success', 'Резервација Избришана', 'Вашата резервација е успешно избришана!')
    await loadReservations()
  } catch (error) {
    console.error('Error deleting reservation:', error)
    addNotification('error', 'Грешка', 'Неуспешно бришење на резервацијата')
  }
}

const addNotification = (type, title, message) => {
  const notification = {
    id: Date.now(),
    type,
    title,
    message,
    timestamp: new Date()
  }
  notifications.value.push(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    removeNotification(notification.id)
  }, 5000)
}

const removeNotification = (id) => {
  const index = notifications.value.findIndex(n => n.id === id)
  if (index > -1) {
    notifications.value.splice(index, 1)
  }
}

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'pending':
      return 'text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full text-xs font-medium'
    case 'confirmed':
      return 'text-green-600 bg-green-100 px-2 py-1 rounded-full text-xs font-medium'
    case 'cancelled':
      return 'text-red-600 bg-red-100 px-2 py-1 rounded-full text-xs font-medium'
    default:
      return 'text-gray-600 bg-gray-100 px-2 py-1 rounded-full text-xs font-medium'
  }
}

const loadMessages = async () => {
  try {
    messagesLoading.value = true
    // For now, we'll get messages from the user profile endpoint
    // In a real implementation, you'd have a dedicated messages endpoint
    const response = await api.get('/profile')
    messages.value = response.data.admin_messages || []
  } catch (error) {
    console.error('Error loading messages:', error)
    addNotification('error', 'Error', 'Failed to load messages')
  } finally {
    messagesLoading.value = false
  }
}

const getMessageIconClass = (type) => {
  switch (type) {
    case 'error':
      return 'text-red-500'
    case 'warning':
      return 'text-yellow-500'
    case 'info':
    default:
      return 'text-blue-500'
  }
}

const getMessageTypeClass = (type) => {
  switch (type) {
    case 'error':
      return 'text-red-700 bg-red-100'
    case 'warning':
      return 'text-yellow-700 bg-yellow-100'
    case 'info':
    default:
      return 'text-blue-700 bg-blue-100'
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
/* Smooth transitions for interactive elements */
button {
  transition: all 0.2s ease;
}
</style>
