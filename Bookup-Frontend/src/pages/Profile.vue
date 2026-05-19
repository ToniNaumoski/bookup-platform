<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center space-x-4">
            <button
              @click="goBack"
              class="flex items-center text-gray-600 hover:text-gray-900"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 011.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 1.414l-6 6z" clip-rule="evenodd" />
              </svg>
              Back to Home
            </button>
          </div>

          <div class="flex items-center space-x-3">
            <button
              @click="navigateToRoute('/login')"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Login
            </button>
            <button
              @click="navigateToRoute('/register-user')"
              class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Register as User
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-12">
        <div class="text-red-500 mb-4">
          <svg class="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button
          @click="fetchProfile"
          class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>

      <!-- Profile Content -->
      <div v-else-if="profile" class="max-w-4xl mx-auto">
        <!-- Profile Header -->
        <div class="bg-white rounded-lg shadow-md p-8 mb-8">
          <div class="flex items-center space-x-6">
            <div class="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {{ profile.name ? profile.name.charAt(0).toUpperCase() : '?' }}
            </div>
            <div>
              <h1 class="text-3xl font-bold text-gray-900">{{ profile.name || 'User' }}</h1>
              <p class="text-gray-600">{{ profile.email }}</p>
              <p class="text-sm text-gray-500 mt-1">
                Role: {{ profile.role || 'User' }}
              </p>
            </div>
          </div>
        </div>

        <!-- Profile Details -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Personal Information -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Full Name</label>
                <p class="mt-1 text-gray-900">{{ profile.name || 'Not provided' }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Email</label>
                <p class="mt-1 text-gray-900">{{ profile.email || 'Not provided' }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Phone</label>
                <p class="mt-1 text-gray-900">{{ profile.phone || 'Not provided' }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Role</label>
                <p class="mt-1 text-gray-900">{{ profile.role || 'User' }}</p>
              </div>
            </div>
          </div>

          <!-- Account Settings -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-6">Account Settings</h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Account Status</label>
                <p class="mt-1 text-green-600">Active</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Email Verified</label>
                <p class="mt-1 text-gray-900">{{ profile.email_verified_at ? 'Yes' : 'No' }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Member Since</label>
                <p class="mt-1 text-gray-900">{{ formatDate(profile.created_at) }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="mt-8 flex flex-col sm:flex-row gap-4">
          <button class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Edit Profile
          </button>
          <button class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors">
            Change Password
          </button>
          <button
            @click="logout"
            class="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const auth = useAuthStore()

const profile = ref(null)
const loading = ref(true)
const error = ref(null)

const navigateToRoute = (routePath) => {
  router.push(routePath)
}

const goBack = () => {
  router.push('/')
}

const fetchProfile = async () => {
  loading.value = true
  error.value = null

  try {
    // Get profile from auth store or fetch from API
    if (auth.user) {
      profile.value = auth.user
    } else {
      // If not in store, you might want to fetch from API
      // For now, we'll use the auth store data
      profile.value = {
        name: 'User',
        email: 'user@example.com',
        role: 'user'
      }
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load profile'
    console.error('Error fetching profile:', err)
  } finally {
    loading.value = false
  }
}

const formatDate = (dateString) => {
  if (!dateString) return 'Unknown'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const logout = () => {
  auth.logout()
  router.push('/')
}

onMounted(() => {
  fetchProfile()
})
</script>

<style scoped>
/* Additional styles if needed */
</style>
