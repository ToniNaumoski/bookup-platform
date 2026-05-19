import { defineStore } from 'pinia'
import api from '../api'

export const useBusinessStore = defineStore('business', {
  state: () => ({
    businesses: [],
    filters: {
      cities: [],
      categories: []
    },
    loading: false,
    error: null,
    pagination: {
      current_page: 1,
      last_page: 1,
      total: 0,
      per_page: 12
    },
    filtersLoaded: false
  }),

  getters: {
    hasBusinesses: (state) => state.businesses.length > 0,
    isLoading: (state) => state.loading,
    hasError: (state) => !!state.error,
    currentPage: (state) => state.pagination.current_page,
    lastPage: (state) => state.pagination.last_page,
    totalBusinesses: (state) => state.pagination.total
  },

  actions: {
    async fetchApprovedBusinesses(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await api.get('/businesses/approved', { params })

        if (response.data.success) {
          this.businesses = response.data.businesses.data
          this.pagination = {
            current_page: response.data.businesses.current_page,
            last_page: response.data.businesses.last_page,
            total: response.data.businesses.total,
            per_page: response.data.businesses.per_page
          }
        } else {
          this.error = 'Failed to fetch businesses'
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch businesses'
        console.error('Error fetching businesses:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchFilters() {
      if (this.filtersLoaded) return

      try {
        const response = await api.get('/businesses/filters')

        if (response.data.success) {
          this.filters = response.data.filters
          this.filtersLoaded = true
        }
      } catch (error) {
        console.error('Error fetching filters:', error)
      }
    },

    async loadMoreBusinesses() {
      if (this.loading || this.currentPage >= this.lastPage) return

      this.loading = true
      try {
        const response = await api.get('/businesses/approved', {
          params: { page: this.currentPage + 1 }
        })

        if (response.data.success) {
          this.businesses = [...this.businesses, ...response.data.businesses.data]
          this.pagination = {
            current_page: response.data.businesses.current_page,
            last_page: response.data.businesses.last_page,
            total: response.data.businesses.total,
            per_page: response.data.businesses.per_page
          }
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load more businesses'
      } finally {
        this.loading = false
      }
    },

    clearBusinesses() {
      this.businesses = []
      this.pagination = {
        current_page: 1,
        last_page: 1,
        total: 0,
        per_page: 12
      }
      this.error = null
    },

    async fetchBusinessDetail(id) {
      try {
        const response = await api.get(`/businesses/${id}`)

        if (response.data.success) {
          return response.data.business
        } else {
          throw new Error('Business not found')
        }
      } catch (error) {
        console.error('Error fetching business detail:', error)
        throw error
      }
    }
  }
})
