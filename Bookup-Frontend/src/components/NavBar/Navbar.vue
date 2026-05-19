<template>
  <!-- Main Header -->
  <header class="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center py-6">
        <!-- Logo and Brand -->
        <div class="flex items-center space-x-4">
          <div class="flex-shrink-0">
            <h1 class="text-3xl font-bold tracking-tight">BookiRaj</h1>
          </div>
          <div class="hidden md:block">
            <p class="text-blue-100 text-sm font-medium">Find and book local businesses</p>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-4">
          <!-- Not Logged In -->
          <template v-if="!isLoggedIn">
            <button
              @click="navigateToRoute('/login')"
              class="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Login
            </button>
            <button
              @click="navigateToRoute('/register-user')"
              class="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Register as User
            </button>
            <button
              @click="navigateToRoute('/register-business')"
              class="bg-purple-500 hover:bg-purple-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Register Business
            </button>
            <button
              @click="navigateToRoute('/super-admin-login')"
              class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Admin Login
            </button>
          </template>

          <!-- Logged In - User -->
          <template v-else-if="auth.role === 'user'">
            <span class="text-white text-sm mr-4">{{ auth.user || 'User' }}</span>
            <button
              @click="navigateToRoute('/user-dashboard')"
              class="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Dashboard
            </button>
            <button
              @click="logout"
              class="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </template>

          <!-- Logged In - Business -->
          <template v-else-if="auth.role === 'business'">
            <span class="text-white text-sm mr-4">{{ auth.user || 'Business Owner' }}</span>
            <button
              @click="navigateToRoute('/business-dashboard')"
              class="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Business Dashboard
            </button>
            <button
              @click="logout"
              class="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </template>

          <!-- Fallback for any logged in user -->
          <template v-else-if="isLoggedIn">
            <span class="text-white text-sm mr-4">{{ auth.user || 'User' }}</span>
            <button
              @click="logout"
              class="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </template>

          <!-- Logged In - Super Admin -->
          <template v-else-if="auth.role === 'super_admin'">
            <span class="text-white text-sm mr-4">{{ auth.user || 'Admin' }}</span>
            <button
              @click="navigateToRoute('/super-admin-dashboard')"
              class="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Admin Dashboard
            </button>
            <button
              @click="logout"
              class="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </template>
        </nav>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button
            @click="toggleMenu"
            class="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition duration-200"
          >
            <div class="flex flex-col space-y-1">
              <div class="w-1.5 h-1.5 bg-black rounded-full"></div>
              <div class="w-1.5 h-1.5 bg-black rounded-full"></div>
              <div class="w-1.5 h-1.5 bg-black rounded-full"></div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Menu -->
    <div v-if="isOpen" class="md:hidden bg-blue-800 border-t border-blue-700">
      <div class="px-4 py-4 space-y-3">
        <!-- Not Logged In -->
        <template v-if="!isLoggedIn">
          <button
            @click="navigateToRoute('/login')"
            class="block w-full text-left bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Login
          </button>
          <button
            @click="navigateToRoute('/register-user')"
            class="block w-full text-left bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Register as User
          </button>
          <button
            @click="navigateToRoute('/register-business')"
            class="block w-full text-left bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Register Business
          </button>
          <button
            @click="navigateToRoute('/super-admin-login')"
            class="block w-full text-left bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Admin Login
          </button>
        </template>

        <!-- Logged In - User -->
        <template v-else-if="auth.role === 'user'">
          <button
            @click="navigateToRoute('/user-dashboard')"
            class="block w-full text-left bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Dashboard
          </button>
          <button
            @click="logout"
            class="block w-full text-left bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </template>

        <!-- Logged In - Business -->
        <template v-else-if="auth.role === 'business'">
          <button
            @click="navigateToRoute('/business-dashboard')"
            class="block w-full text-left bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Business Dashboard
          </button>
          <button
            @click="logout"
            class="block w-full text-left bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </template>

        <!-- Logged In - Super Admin -->
        <template v-else-if="auth.role === 'super_admin'">
          <button
            @click="navigateToRoute('/super-admin-dashboard')"
            class="block w-full text-left bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Admin Dashboard
          </button>
          <button
            @click="logout"
            class="block w-full text-left bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </template>
      </div>
    </div>
  </header>


</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from './../../store/auth'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const auth = useAuthStore()
const router = useRouter()

const isLoggedIn = computed(() => auth.isLoggedIn)
const isOpen = ref(false)
const showLanguageMenu = ref(false)

// Language configuration
const availableLanguages = [
{ code: 'mk', label: 'Македонски' },
  { code: 'en', label: 'English' }
  
]

const currentLanguage = computed(() => {
  return availableLanguages.find(lang => lang.code === locale.value) || availableLanguages[0]
})

// Load saved language from localStorage
onMounted(() => {
  const savedLanguage = localStorage.getItem('userLanguage')
  if (savedLanguage && ['en', 'mk'].includes(savedLanguage)) {
    locale.value = savedLanguage
  }
})

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function toggleLanguageMenu() {
  showLanguageMenu.value = !showLanguageMenu.value
}

function setLanguage(lang) {
  locale.value = lang
  localStorage.setItem('userLanguage', lang)
  showLanguageMenu.value = false
}

function navigateToRoute(route) {
  router.push(route)
  isOpen.value = false // Close mobile menu after navigation
}

function logout() {
  auth.logout()
  isOpen.value = false
  router.push('/home')
}
</script>

<style scoped>

</style>
