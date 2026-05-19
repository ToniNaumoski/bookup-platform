<template>
    <nav class="bg-white border-b border-gray-200 px-4 py-4">
      <div class="flex justify-between items-center max-w-7xl mx-auto">
        <div class="text-2xl font-bold text-gray-800"></div>
  
        <!-- Hamburger Button -->
        <button @click="toggleMenu" class="md:hidden text-gray-600 focus:outline-none">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
               viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
  
        <!-- Desktop Menu -->
        <ul class="hidden md:flex space-x-6">
          <template v-if="!isLoggedIn">
            <li>
              <router-link to="/home" class="text-blue-600 hover:underline">Home</router-link>
            </li>
            <li>
              <router-link to="/register" class="text-blue-600 hover:underline">Register</router-link>
            </li>
            <li>
              <router-link to="/login" class="text-blue-600 hover:underline">Login</router-link>
            </li>
          </template>
          <template v-else>
            <li>
              <router-link to="/posts" class="text-blue-600 hover:underline">Posts</router-link>
            </li>
            <li>
              <router-link to="/addposts" class="text-blue-600 hover:underline">Add Posts</router-link>
            </li>
            <li>
              <button @click="logout" class="text-red-600 hover:underline">Logout</button>
            </li>
          </template>
        </ul>
      </div>
  
      <!-- Mobile Menu -->
      <div v-if="isOpen" class="md:hidden mt-4 space-y-2">
        <ul class="flex flex-col space-y-2">
          <template v-if="!isLoggedIn">
            <li>
              <router-link to="/home" class="block text-blue-600 hover:underline">Home</router-link>
            </li>
            <li>
              <router-link to="/register" class="block text-blue-600 hover:underline">Register</router-link>
            </li>
            <li>
              <router-link to="/login" class="block text-blue-600 hover:underline">Login</router-link>
            </li>
          </template>
          <template v-else>
            <li>
              <router-link to="/posts" class="block text-blue-600 hover:underline">Posts</router-link>
            </li>
            <li>
              <router-link to="/addposts" class="block text-blue-600 hover:underline">Add Posts</router-link>
            </li>
            <li>
              <button @click="logout" class="block text-red-600 hover:underline">Logout</button>
            </li>
          </template>
        </ul>
      </div>
    </nav>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue'
  import { useAuthStore } from './../../store/auth'
  import { useRouter } from 'vue-router'
  
  const auth = useAuthStore()
  const router = useRouter()
  
  const isLoggedIn = computed(() => auth.isLoggedIn)
  const isOpen = ref(false)
  
  function toggleMenu() {
    isOpen.value = !isOpen.value
  }
  
  function logout() {
    auth.logout()
    isOpen.value = false
    router.push('/home')
  }
  </script>