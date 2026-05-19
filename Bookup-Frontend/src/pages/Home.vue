<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Full Page Loading -->
    <Loading v-if="isInitialLoading" text="Се вчитуваат бизнисите..." />

    <!-- Main Content -->
    <main v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Welcome Section -->
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">
          Откријте локални бизниси
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Најдете и резервирајте термини со одобрени локални бизниси во вашиот регион.
          Пребарувајте по категорија, локација или барајте специфични услуги.
        </p>
      </div>

      <!-- Filters -->
      <BusinessFilters />

      <!-- Loading State -->
      <div v-if="businessStore.isLoading && !businessStore.hasBusinesses" class="text-center py-12">
        <InlineLoader text="Се вчитуваат бизнисите..." />
      </div>

      <!-- Error State -->
      <div v-else-if="businessStore.hasError" class="text-center py-12">
        <div class="text-red-500 mb-4">
          <svg class="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="text-gray-600 mb-4">{{ businessStore.error }}</p>
        <button
          @click="businessStore.fetchApprovedBusinesses()"
          class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>

      <!-- Business Grid -->
      <div v-else-if="businessStore.hasBusinesses" class="mb-8">
        <div class="flex justify-between items-center mb-6">
          <p class="text-gray-600">
            Showing {{ businessStore.businesses.length }} of {{ businessStore.totalBusinesses }} businesses
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <BusinessCard
            v-for="business in businessStore.businesses"
            :key="business.id"
            :business="business"
          />
        </div>

        <!-- Load More Button -->
        <div v-if="businessStore.currentPage < businessStore.lastPage" class="text-center mt-8">
          <button
            @click="businessStore.loadMoreBusinesses()"
            :disabled="businessStore.isLoading"
            class="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            <span v-if="businessStore.isLoading">Loading...</span>
            <span v-else>Load More Businesses</span>
          </button>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <div class="text-gray-400 mb-4">
          <svg class="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No businesses found</h3>
        <p class="text-gray-600 mb-6">
          Try adjusting your filters or check back later for new businesses.
        </p>
        <button
          @click="businessStore.fetchApprovedBusinesses()"
          class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Refresh
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBusinessStore } from '../store/business'
import { useAuthStore } from '../store/auth'
import BusinessFilters from '../components/BusinessFilters.vue'
import BusinessCard from '../components/BusinessCard.vue'
import Loading from '../components/Shared/Loading.vue'
import InlineLoader from '../components/Shared/InlineLoader.vue'
import api from '../api'

const router = useRouter()
const businessStore = useBusinessStore()
const authStore = useAuthStore()

const isInitialLoading = ref(true)
const availableSlots = ref([])
const loadingSlots = ref(false)
const hasMoreSlots = ref(false)
const loadingMoreSlots = ref(false)
const slotsPage = ref(1)

const isLoggedIn = computed(() => authStore.isLoggedIn)
const userRole = computed(() => authStore.user?.role)
const userName = computed(() => authStore.user?.name)

const navigateToRoute = (route) => {
  router.push(route)
}

// Helper functions
const formatFullDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatTime = (timeString) => {
  if (!timeString) return 'N/A'

  // If it's already in HH:MM format, return as is
  if (typeof timeString === 'string' && /^\d{2}:\d{2}$/.test(timeString)) {
    return timeString
  }

  // If it has seconds (HH:MM:SS), remove the seconds
  if (typeof timeString === 'string' && /^\d{2}:\d{2}:\d{2}$/.test(timeString)) {
    return timeString.substring(0, 5) // Take only HH:MM part
  }

  // If it's a full datetime string, extract time part
  if (typeof timeString === 'string') {
    const date = new Date(timeString)
    if (!isNaN(date.getTime())) {
      const timePart = date.toTimeString().split(' ')[0] // Get HH:MM:SS part
      return timePart.substring(0, 5) // Return only HH:MM
    }
  }

  return timeString
}

// Fetch available slots
const fetchAvailableSlots = async (page = 1) => {
  loadingSlots.value = true
  try {
    const response = await api.get('/reservations/available', {
      params: { page, per_page: 20 }
    })

    if (response.data.success) {
      if (page === 1) {
        availableSlots.value = response.data.slots.data
      } else {
        availableSlots.value = [...availableSlots.value, ...response.data.slots.data]
      }

      hasMoreSlots.value = response.data.slots.current_page < response.data.slots.last_page
      slotsPage.value = response.data.slots.current_page
    }
  } catch (error) {
    console.error('Error fetching available slots:', error)
  } finally {
    loadingSlots.value = false
  }
}

const loadMoreSlots = async () => {
  if (loadingMoreSlots.value || !hasMoreSlots.value) return

  loadingMoreSlots.value = true
  try {
    await fetchAvailableSlots(slotsPage.value + 1)
  } finally {
    loadingMoreSlots.value = false
  }
}

const bookSlot = async (slot) => {
  if (!isLoggedIn.value) {
    alert('Мора да бидете најавени за да резервирате термин.')
    return
  }

  if (!confirm(`Дали сте сигурни дека сакате да го резервирате терминот ${formatTime(slot.time)} на ${formatFullDate(slot.date)}?`)) {
    return
  }

  try {
    const response = await api.post('/reservations', {
      business_id: slot.business_id,
      date: slot.date,
      time: formatTime(slot.time)
    })

    alert('Резервацијата е успешно креирана! Бизнисот ќе ја разгледа вашата барање.')

    // Refresh available slots to remove the booked slot
    await fetchAvailableSlots(1)

  } catch (error) {
    console.error('Error booking slot:', error)
    if (error.response?.data?.message) {
      alert(error.response.data.message)
    } else if (error.response?.data?.errors) {
      const errors = Object.values(error.response.data.errors).flat()
      alert('Грешка при валидација:\n' + errors.join('\n'))
    } else {
      alert('Грешка при резервирање на терминот. Обидете се повторно.')
    }
  }
}

// Initialize business data on component mount (always show businesses)
onMounted(async () => {
  try {
    // Force reload auth data from localStorage to ensure it's up to date
    authStore.reloadFromStorage()

    // Always load business data regardless of login status
    await businessStore.fetchFilters()
    await businessStore.fetchApprovedBusinesses()
  } catch (error) {
    console.error('Error loading initial data:', error)
  } finally {
    isInitialLoading.value = false
  }
})
</script>

<style scoped>
/* Smooth transitions for interactive elements */
button {
  transition: all 0.2s ease;
}
</style>
