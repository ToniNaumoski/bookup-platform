<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
            <p class="text-gray-600">Welcome, {{ authStore.user }}</p>
          </div>
          <div class="flex space-x-4">
            <button
              @click="$router.push('/admin/business-review')"
              class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Business Review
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

    <!-- Stats Cards -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Total Users -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.total_users }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Active Users -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Active Users</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.active_users }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Blocked Users -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Blocked Users</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.blocked_users }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Suspended Users -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Suspended Users</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.suspended_users }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Total Businesses -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Total Businesses</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.total_businesses }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Approved Businesses -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Approved Businesses</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.approved_businesses }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Pending Businesses -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Pending Businesses</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.pending_businesses }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Total Reservations -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Total Reservations</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.total_reservations }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabs -->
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
          <!-- Users Tab -->
          <div v-if="activeTab === 'users'">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="user in users" :key="user.id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ user.name }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ user.email }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ user.phone }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getRoleBadgeClass(user.role)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                        {{ user.role }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getStatusBadgeClass(user.status || 'active')" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                        {{ user.status || 'active' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDate(user.created_at) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <div class="flex space-x-1">
                        <button
                          v-if="user.status !== 'blocked' && user.role !== 'super_admin'"
                          @click="blockUser(user.id)"
                          class="text-red-600 hover:text-red-900 text-xs px-2 py-1 border border-red-300 rounded"
                          title="Block User"
                        >
                          Block
                        </button>
                        <button
                          v-if="user.status === 'blocked'"
                          @click="unblockUser(user.id)"
                          class="text-green-600 hover:text-green-900 text-xs px-2 py-1 border border-green-300 rounded"
                          title="Unblock User"
                        >
                          Unblock
                        </button>
                        <button
                          v-if="user.status !== 'suspended' && user.role !== 'super_admin'"
                          @click="suspendUser(user.id)"
                          class="text-yellow-600 hover:text-yellow-900 text-xs px-2 py-1 border border-yellow-300 rounded"
                          title="Suspend User"
                        >
                          Suspend
                        </button>
                        <button
                          @click="viewUserDetails(user.id)"
                          class="text-blue-600 hover:text-blue-900 text-xs px-2 py-1 border border-blue-300 rounded"
                          title="View Details"
                        >
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Businesses Tab -->
          <div v-if="activeTab === 'businesses'">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Business Name</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">City</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="business in businesses" :key="business.id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ business.name }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ business.user?.name }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ business.main_category }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ business.city }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getStatusBadgeClass(business.status)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                        {{ business.status || 'pending' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        v-if="!business.status || business.status === 'pending'"
                        @click="approveBusiness(business.id)"
                        class="text-green-600 hover:text-green-900 mr-3"
                      >
                        Approve
                      </button>
                      <button
                        v-if="!business.status || business.status === 'pending'"
                        @click="rejectBusiness(business.id)"
                        class="text-red-600 hover:text-red-900"
                      >
                        Reject
                      </button>
                      <span v-else class="text-gray-500">{{ business.status }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Reservations Tab -->
          <div v-if="activeTab === 'reservations'">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Business</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="reservation in reservations" :key="reservation.id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ reservation.user?.name }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ reservation.business?.name }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDate(reservation.date) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ reservation.time }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getStatusBadgeClass(reservation.status)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                        {{ reservation.status }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        v-if="reservation.status === 'active'"
                        @click="cancelReservation(reservation.id)"
                        class="text-red-600 hover:text-red-900"
                      >
                        Cancel
                      </button>
                      <span v-else class="text-gray-500">{{ reservation.status }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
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
          notification.type === 'info' ? 'border-l-4 border-blue-400' : 'border-l-4 border-red-400'
        ]"
      >
        <div class="p-4">
          <div class="flex items-start">
            <div class="flex-shrink-0">
              <svg v-if="notification.type === 'success'" class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg v-else-if="notification.type === 'info'" class="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg v-else class="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth'
import api from '../../api'
import websocketService from '../../services/websocket'

const router = useRouter()
const authStore = useAuthStore()

const activeTab = ref('users')
const stats = ref({
  total_users: 0,
  total_businesses: 0,
  total_reservations: 0,
  active_reservations: 0
})

const users = ref([])
const businesses = ref([])
const reservations = ref([])
const notifications = ref([])

const tabs = [
  { id: 'users', name: 'Users' },
  { id: 'businesses', name: 'Businesses' },
  { id: 'reservations', name: 'Reservations' }
]

onMounted(async () => {
  await loadDashboardData()
  initializeWebSocket()
})

onUnmounted(() => {
  // Disconnect WebSocket
  websocketService.disconnect()
})

const loadDashboardData = async () => {
  try {
    console.log('Loading dashboard data...')
    console.log('Auth token:', authStore.token)
    console.log('User role:', authStore.role)

    // Load dashboard stats using new endpoint
    console.log('Fetching stats...')
    const statsResponse = await api.get('/admin/stats')
    console.log('Stats response:', statsResponse.data)
    stats.value = statsResponse.data.stats

    // Load users
    console.log('Fetching users...')
    const usersResponse = await api.get('/admin/users')
    console.log('Users response:', usersResponse.data)
    users.value = usersResponse.data.users

    // Load businesses
    console.log('Fetching businesses...')
    const businessesResponse = await api.get('/admin/businesses')
    console.log('Businesses response:', businessesResponse.data)
    businesses.value = businessesResponse.data.businesses

    // Load reservations
    console.log('Fetching reservations...')
    const reservationsResponse = await api.get('/admin/reservations')
    console.log('Reservations response:', reservationsResponse.data)
    reservations.value = reservationsResponse.data.reservations

    console.log('Dashboard data loaded successfully')

  } catch (error) {
    console.error('Error loading dashboard data:', error)
    console.error('Error response:', error.response)
    console.error('Error status:', error.response?.status)
    console.error('Error data:', error.response?.data)

    let errorMessage = 'Failed to load dashboard data'
    if (error.response?.status === 403) {
      errorMessage = 'Access denied. Super admin privileges required.'
    } else if (error.response?.status === 401) {
      errorMessage = 'Authentication required. Please log in again.'
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message
    }

    addNotification('error', 'Error', errorMessage)
  }
}

const initializeWebSocket = () => {
  try {
    // Get token from auth store
    const token = authStore.token || localStorage.getItem('userToken')
    
    if (!token) {
      console.warn('No authentication token found for WebSocket connection')
      return
    }

    // Connect to WebSocket
    websocketService.connect(token)

    // Listen for business created events
    websocketService.onBusinessCreated((data) => {
      console.log('New business created:', data)
      addNotification('info', 'New Business', data.message)
      
      // Refresh dashboard data
      loadDashboardData()
    })

    // Listen for reservation created events
    websocketService.onReservationCreated((data) => {
      console.log('New reservation created:', data)
      addNotification('info', 'New Reservation', data.message)
      
      // Refresh dashboard data
      loadDashboardData()
    })

    console.log('WebSocket initialized successfully')
  } catch (error) {
    console.error('WebSocket initialization failed:', error)
    addNotification('error', 'WebSocket Error', 'Failed to connect to real-time notifications')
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

const getRoleBadgeClass = (role) => {
  switch (role) {
    case 'super_admin':
      return 'bg-purple-100 text-purple-800'
    case 'business':
      return 'bg-blue-100 text-blue-800'
    case 'user':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'approved':
    case 'active':
      return 'bg-green-100 text-green-800'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'rejected':
    case 'cancelled':
    case 'blocked':
      return 'bg-red-100 text-red-800'
    case 'suspended':
      return 'bg-orange-100 text-orange-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

const approveBusiness = async (businessId) => {
  try {
    await api.put(`/admin/businesses/${businessId}/approve`)
    addNotification('success', 'Business Approved', 'Business has been approved successfully')
    await loadDashboardData()
  } catch (error) {
    console.error('Error approving business:', error)
    addNotification('error', 'Error', 'Failed to approve business')
  }
}

const rejectBusiness = async (businessId) => {
  try {
    await api.put(`/admin/businesses/${businessId}/reject`)
    addNotification('success', 'Business Rejected', 'Business has been rejected')
    await loadDashboardData()
  } catch (error) {
    console.error('Error rejecting business:', error)
    addNotification('error', 'Error', 'Failed to reject business')
  }
}

const cancelReservation = async (reservationId) => {
  try {
    await api.put(`/admin/reservations/${reservationId}/cancel`)
    addNotification('success', 'Reservation Cancelled', 'Reservation has been cancelled')
    await loadDashboardData()
  } catch (error) {
    console.error('Error cancelling reservation:', error)
    addNotification('error', 'Error', 'Failed to cancel reservation')
  }
}

const blockUser = async (userId) => {
  if (!confirm('Are you sure you want to block this user?')) return

  try {
    const reason = prompt('Enter reason for blocking (this will be sent to the user):')
    if (!reason || reason.trim() === '') {
      alert('Please provide a reason for blocking.')
      return
    }

    // First block the user
    await api.put(`/admin/users/${userId}/block`, { reason: reason.trim() })

    // Then send a message to the user explaining the block
    const message = `Your account has been blocked for the following reason: ${reason.trim()}. Please contact support if you believe this is an error.`
    await api.post(`/admin/users/${userId}/message`, {
      message: message,
      type: 'error'
    })

    addNotification('success', 'User Blocked', 'User has been blocked and notified successfully')
    await loadDashboardData()
  } catch (error) {
    console.error('Error blocking user:', error)
    addNotification('error', 'Error', 'Failed to block user')
  }
}

const unblockUser = async (userId) => {
  if (!confirm('Are you sure you want to unblock this user?')) return

  try {
    await api.put(`/admin/users/${userId}/unblock`)
    addNotification('success', 'User Unblocked', 'User has been unblocked successfully')
    await loadDashboardData()
  } catch (error) {
    console.error('Error unblocking user:', error)
    addNotification('error', 'Error', 'Failed to unblock user')
  }
}

const suspendUser = async (userId) => {
  if (!confirm('Are you sure you want to suspend this user?')) return

  try {
    const reason = prompt('Enter reason for suspension (this will be sent to the user):')
    if (!reason || reason.trim() === '') {
      alert('Please provide a reason for suspension.')
      return
    }

    // First suspend the user
    await api.put(`/admin/users/${userId}/suspend`, { reason: reason.trim() })

    // Then send a message to the user explaining the suspension
    const message = `Your account has been suspended for the following reason: ${reason.trim()}. Please contact support if you believe this is an error.`
    await api.post(`/admin/users/${userId}/message`, {
      message: message,
      type: 'warning'
    })

    addNotification('success', 'User Suspended', 'User has been suspended and notified successfully')
    await loadDashboardData()
  } catch (error) {
    console.error('Error suspending user:', error)
    addNotification('error', 'Error', 'Failed to suspend user')
  }
}

const viewUserDetails = async (userId) => {
  try {
    const response = await api.get(`/admin/users/${userId}`)
    const user = response.data.user

    // Create a detailed view of the user
    const details = `
Name: ${user.name}
Email: ${user.email}
Phone: ${user.phone}
Role: ${user.role}
Status: ${user.status || 'active'}
Created: ${formatDate(user.created_at)}
Business: ${user.business ? user.business.name : 'None'}
Reservations: ${user.reservations ? user.reservations.length : 0}
Blocked Reason: ${user.block_reason || 'N/A'}
Blocked By: ${user.blocked_by ? 'Admin' : 'N/A'}
    `.trim()

    alert(`User Details:\n\n${details}`)
  } catch (error) {
    console.error('Error fetching user details:', error)
    addNotification('error', 'Error', 'Failed to fetch user details')
  }
}

const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>
