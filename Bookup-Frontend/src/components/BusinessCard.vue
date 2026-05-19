<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <!-- Business Image / Gallery -->
    <div class="relative h-48 bg-gray-200">
      <!-- Gallery Slider (if multiple images) -->
      <div v-if="getGalleryImages().length > 1" class="relative w-full h-full">
        <div class="relative w-full h-full overflow-hidden rounded-t-lg">
          <div
            class="flex h-full transition-transform duration-500 ease-in-out"
            :style="{ transform: `translateX(-${currentImageIndex * 100}%)` }"
          >
            <img
              v-for="(image, index) in getGalleryImages()"
              :key="`card-gallery-${index}`"
              :src="getImageUrl(image)"
              :alt="`${business.name} gallery image ${index + 1}`"
              class="w-full h-full object-cover flex-shrink-0"
            />
          </div>
        </div>



        <!-- Navigation Dots -->
        <div class="absolute bottom-2 right-2 flex space-x-1">
          <div
            v-for="(image, index) in getGalleryImages().slice(0, 3)"
            :key="index"
            class="w-1.5 h-1.5 rounded-full bg-white bg-opacity-60 transition-opacity duration-300"
            :class="{ 'bg-opacity-100': index === currentImageIndex }"
          ></div>
        </div>
      </div>

      <!-- Single Gallery Image -->
      <img
        v-else-if="getGalleryImages().length === 1"
        :src="getImageUrl(getGalleryImages()[0])"
        :alt="business.name"
        class="w-full h-full object-cover"
      />

      <!-- Cover Image (legacy support) -->
      <img
        v-else-if="business.cover_image"
        :src="getImageUrl(business.cover_image)"
        :alt="business.name"
        class="w-full h-full object-cover"
      />

      <!-- Placeholder -->
      <div
        v-else
        class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200"
      >
        <svg class="w-16 h-16 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
        </svg>
      </div>

      <!-- Category Badge -->
      <div class="absolute top-3 left-3">
        <span class="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium">
          {{ business.main_category || 'Business' }}
        </span>
      </div>

      <!-- Active Reservation Count -->
      <div v-if="getActiveReservationCount() > 0" class="absolute bottom-3 left-3">
        <span class="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center">
          <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ getActiveReservationCount() }} {{ getActiveReservationCount() === 1 ? 'слободна резервација' : 'слободни резервации' }}
        </span>
      </div>
    </div>

    <!-- Business Info -->
    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
        {{ business.name }}
      </h3>

      <p class="text-gray-600 text-sm mb-3 line-clamp-2">
        {{ business.description || 'No description available' }}
      </p>

      <!-- Location -->
      <div class="flex items-center text-gray-500 text-sm mb-2">
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
        </svg>
        <span class="line-clamp-1">
          {{ business.city || 'Location not specified' }}
          {{ business.street ? `, ${business.street}` : '' }}
        </span>
      </div>

      <!-- Working Hours Preview -->
      <div v-if="business.working_hours" class="flex items-center text-gray-500 text-sm mb-3">
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
        </svg>
        <span>Open today</span>
      </div>

      <!-- Action Button -->
      <button
        @click="viewBusinessDetails"
        class="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
      >
        View Details
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  business: {
    type: Object,
    required: true
  }
})

const currentImageIndex = ref(0)
const autoSlideInterval = ref(null)

const viewBusinessDetails = () => {
  router.push(`/business/${props.business.id}`)
}

const getImageUrl = (imagePath) => {
  if (!imagePath) return ''

  // If it's already a full URL, return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath
  }

  // If it's a relative path, prepend the backend URL
  if (imagePath.startsWith('/')) {
    return `http://127.0.0.1:8000${imagePath}`
  }

  // If it's a storage path, construct full URL
  return `http://127.0.0.1:8000/storage/${imagePath}`
}

const getGalleryImages = () => {
  if (!props.business?.gallery) return []

  // Handle different gallery data formats
  if (Array.isArray(props.business.gallery)) {
    return props.business.gallery.filter(img => img && img.trim())
  }

  if (typeof props.business.gallery === 'string') {
    try {
      const parsed = JSON.parse(props.business.gallery)
      return Array.isArray(parsed) ? parsed.filter(img => img && img.trim()) : []
    } catch {
      return []
    }
  }

  return []
}

const startAutoSlide = () => {
  const images = getGalleryImages()
  if (images.length > 1) {
    autoSlideInterval.value = setInterval(() => {
      currentImageIndex.value = (currentImageIndex.value + 1) % images.length
    }, 3000) // Change image every 3 seconds
  }
}

const getActiveReservationCount = () => {
  if (!props.business?.reservations) return 0

  // Count only available slots that can be booked
  return props.business.reservations.filter(reservation => reservation.status === 'available').length
}

const stopAutoSlide = () => {
  if (autoSlideInterval.value) {
    clearInterval(autoSlideInterval.value)
    autoSlideInterval.value = null
  }
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  stopAutoSlide()
})
</script>

<style scoped>
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
</style>
