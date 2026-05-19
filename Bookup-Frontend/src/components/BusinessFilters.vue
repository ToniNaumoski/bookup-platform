<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-6">
    <div class="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
      <!-- Search Input -->
      <div class="flex-1">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Search Businesses
        </label>
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by business name..."
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            @input="debouncedSearch"
          />
          <svg class="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>

      <!-- City Filter -->
      <div class="w-full lg:w-48">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          City
        </label>
        <select
          v-model="selectedCity"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          @change="applyFilters"
        >
          <option value="">All Cities</option>
          <option
            v-for="city in filters.cities"
            :key="city"
            :value="city"
          >
            {{ city }}
          </option>
        </select>
      </div>

      <!-- Category Filter -->
      <div class="w-full lg:w-48">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <select
          v-model="selectedCategory"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          @change="applyFilters"
        >
          <option value="">All Categories</option>
          <option
            v-for="category in filters.categories"
            :key="category"
            :value="category"
          >
            {{ category }}
          </option>
        </select>
      </div>

      <!-- Clear Filters Button -->
      <div class="w-full lg:w-auto">
        <button
          v-if="hasActiveFilters"
          @click="clearFilters"
          class="w-full lg:w-auto px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200"
        >
          Clear Filters
        </button>
      </div>
    </div>

    <!-- Active Filters Display -->
    <div v-if="hasActiveFilters" class="mt-4 flex flex-wrap gap-2">
      <span class="text-sm text-gray-600">Active filters:</span>

      <span
        v-if="selectedCity"
        class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800"
      >
        City: {{ selectedCity }}
        <button
          @click="selectedCity = ''"
          class="ml-1 text-blue-600 hover:text-blue-800"
        >
          ×
        </button>
      </span>

      <span
        v-if="selectedCategory"
        class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800"
      >
        Category: {{ selectedCategory }}
        <button
          @click="selectedCategory = ''"
          class="ml-1 text-green-600 hover:text-green-800"
        >
          ×
        </button>
      </span>

      <span
        v-if="searchQuery"
        class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800"
      >
        Search: {{ searchQuery }}
        <button
          @click="searchQuery = ''"
          class="ml-1 text-purple-600 hover:text-purple-800"
        >
          ×
        </button>
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useBusinessStore } from '../store/business'

const businessStore = useBusinessStore()

// Reactive data
const searchQuery = ref('')
const selectedCity = ref('')
const selectedCategory = ref('')
const searchTimeout = ref(null)

// Computed properties
const filters = computed(() => businessStore.filters)
const hasActiveFilters = computed(() => {
  return selectedCity.value || selectedCategory.value || searchQuery.value
})

// Methods
const debouncedSearch = () => {
  clearTimeout(searchTimeout.value)
  searchTimeout.value = setTimeout(() => {
    applyFilters()
  }, 500)
}

const applyFilters = () => {
  const params = {}

  if (selectedCity.value) params.city = selectedCity.value
  if (selectedCategory.value) params.category = selectedCategory.value
  if (searchQuery.value) params.search = searchQuery.value

  businessStore.fetchApprovedBusinesses(params)
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedCity.value = ''
  selectedCategory.value = ''
  businessStore.fetchApprovedBusinesses()
}

// Watch for filter changes
watch([selectedCity, selectedCategory], () => {
  applyFilters()
})

// Initialize filters on mount
onMounted(() => {
  businessStore.fetchFilters()
})
</script>

<style scoped>
select {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.5rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  padding-right: 2.5rem;
}
</style>
