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
              Back to Businesses
            </button>
          </div>

          <div class="flex items-center space-x-3">
            <button
              v-if="!isLoggedIn"
              @click="navigateToRoute('/login')"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Login
            </button>
            <button
              v-if="!isLoggedIn"
              @click="navigateToRoute('/register-user')"
              class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Register as User
            </button>
            <div v-if="isLoggedIn" class="flex items-center space-x-3">
              <span class="text-gray-700 text-sm">Welcome, {{ userName }}</span>
              <button
                @click="logout"
                class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center py-12">
        <div class="text-red-500 mb-4">
          <svg class="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button
          @click="fetchBusinessDetail"
          class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    </div>

    <!-- Business Detail Content -->
    <div v-else-if="business" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Business Header -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <!-- Cover Image / Gallery -->
        <div class="relative h-64 bg-gray-200">
          <!-- Gallery Slider (if multiple images) -->
          <div v-if="getGalleryImages().length > 1" class="relative w-full h-full">
            <div class="relative w-full h-full overflow-hidden rounded-lg">
              <div
                class="flex h-full transition-transform duration-500 ease-in-out"
                :style="{ transform: `translateX(-${currentGalleryIndex * 100}%)` }"
              >
                <img
                  v-for="(image, index) in getGalleryImages()"
                  :key="`gallery-${index}`"
                  :src="getImageUrl(image)"
                  :alt="`${business.name} gallery image ${index + 1}`"
                  class="w-full h-full object-cover flex-shrink-0"
                />
              </div>
            </div>

            <!-- Gallery Indicator -->
            <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
              📸 {{ getGalleryImages().length }} слики
            </div>

            <!-- Navigation Arrows -->
            <button
              @click="previousGalleryImage"
              class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 011.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 1.414l-6 6z" clip-rule="evenodd" transform="rotate(90 10 10)" />
              </svg>
            </button>

            <button
              @click="nextGalleryImage"
              class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 011.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 1.414l-6 6z" clip-rule="evenodd" transform="rotate(-90 10 10)" />
              </svg>
            </button>
          </div>

          <!-- Single Cover Image -->
          <img
            v-else-if="getGalleryImages().length === 1"
            :src="getImageUrl(getGalleryImages()[0])"
            :alt="business.name"
            class="w-full h-full object-cover"
          />

          <!-- Cover Image (legacy support) -->
          <img
            v-else-if="business.cover_image"
            :src="business.cover_image"
            :alt="business.name"
            class="w-full h-full object-cover"
          />

          <!-- Placeholder -->
          <div
            v-else
            class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200"
          >
            <svg class="w-20 h-20 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
            </svg>
          </div>

          <!-- Category Badge -->
          <div class="absolute top-4 left-4">
            <span class="bg-blue-500 text-white text-sm px-3 py-1 rounded-full font-medium">
              {{ business.main_category || 'Business' }}
            </span>
          </div>

      <!-- Active Reservation Count -->
      <div v-if="getActiveReservationCount() > 0" class="absolute top-4 right-4">
        <span class="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-medium flex items-center">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ getActiveReservationCount() }} active reservations
        </span>
      </div>
        </div>

        <!-- Business Info -->
        <div class="p-6">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ business.name }}</h1>
              <div class="flex items-center text-gray-600 mb-2">
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                </svg>
                <span>{{ business.city || 'Location not specified' }}
                  {{ business.street ? `, ${business.street}` : '' }}
                  {{ business.street_number ? ` ${business.street_number}` : '' }}
                </span>
              </div>
            </div>

            <button
              v-if="!isLoggedIn"
              @click="navigateToRoute('/login')"
              class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Login to Book
            </button>
            <button
              v-else
              @click="toggleReservationForm"
              class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              {{ showReservationForm ? 'Cancel' : 'Book Appointment' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Reservation Form (for logged-in users) -->
      <div v-if="showReservationForm && isLoggedIn" class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-semibold text-gray-900">Book Your Appointment</h2>
          <button
            @click="showReservationForm = false"
            class="text-gray-400 hover:text-gray-600"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form @submit.prevent="submitReservation" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
              <input
                v-model="reservationForm.date"
                type="date"
                :min="new Date().toISOString().split('T')[0]"
                :max="getMaxSelectableDate()"
                required
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                @change="onDateChange"
              />
              <p class="text-xs text-gray-500 mt-1">
                Only working days are selectable
              </p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
              <select
                v-model="reservationForm.time"
                required
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                :disabled="!reservationForm.date || loadingTimes"
              >
                <option value="">
                  {{ loadingTimes ? 'Loading available times...' : 'Choose a time' }}
                </option>
                <option
                  v-for="time in availableTimes"
                  :key="time"
                  :value="time"
                >
                  {{ time }}
                </option>
              </select>
              <p class="text-xs text-gray-500 mt-1">
                {{ availableTimes.length > 0 ? `${availableTimes.length} available slots` : 'No available slots for this date' }}
              </p>
            </div>
          </div>

          <div class="bg-blue-50 rounded-lg p-4">
            <div class="flex items-start">
              <svg class="w-5 h-5 text-blue-400 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
              </svg>
              <div>
                <h4 class="text-sm font-medium text-blue-800">Reservation Information</h4>
                <p class="text-sm text-blue-700 mt-1">
                  Your reservation will be sent to {{ business?.name }} for approval.
                  You'll receive a notification once they respond.
                </p>
              </div>
            </div>
          </div>

          <div class="flex justify-end space-x-3">
            <button
              type="button"
              @click="showReservationForm = false"
              class="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="submittingReservation"
              class="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-6 py-2 rounded-lg transition-colors flex items-center"
            >
              <svg v-if="submittingReservation" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ submittingReservation ? 'Booking...' : 'Book Appointment' }}
            </button>
          </div>
        </form>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Description -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">About</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ business.description || 'No description available for this business.' }}
            </p>
          </div>

          <!-- Gallery -->
          <div v-if="business.gallery && getGalleryImages().length > 0" class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Gallery</h2>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <img
                v-for="(image, index) in getGalleryImages()"
                :key="index"
                :src="getImageUrl(image)"
                :alt="`${business.name} gallery image ${index + 1}`"
                class="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                @click="openGalleryModal(getImageUrl(image))"
              />
            </div>
          </div>

          <!-- Working Hours -->
          <div v-if="Object.keys(getWorkingHours()).length > 0" class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Работно време</h2>
            <div class="space-y-2">
              <div v-for="(hours, day) in getWorkingHours()" :key="day" class="flex justify-between">
                <span class="font-medium">{{ formatDayName(day) }}</span>
                <span class="text-gray-600">{{ formatWorkingHours(hours) }}</span>
              </div>
            </div>
          </div>

      <!-- Available Slots Section -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <div class="text-center mb-6">
          <button
            @click="showAvailableSlots = !showAvailableSlots"
            class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center"
          >
            <svg v-if="!showAvailableSlots" class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
            </svg>
            <svg v-else class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clip-rule="evenodd" />
            </svg>
            {{ showAvailableSlots ? 'Сокриј слободни термини' : 'Види слободни термини' }}
          </button>
        </div>

        <!-- Collapsible Content -->
        <div v-if="showAvailableSlots">
          <div class="text-center mb-6">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Слободни термини</h3>
            <p class="text-gray-600">Изберете слободен термин и резервирајте го</p>
          </div>

        <!-- Available Slots Display -->
        <div>
          <div v-if="loadingSlots" class="text-center py-8">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
            <p class="text-gray-600 mt-2">Се вчитуваат слободни термини...</p>
          </div>

          <div v-else-if="availableSlots.length > 0" class="space-y-4">
            <div
              v-for="slot in availableSlots"
              :key="slot.id"
              class="border border-gray-200 rounded-lg p-4"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <div class="flex items-center space-x-4 mb-2">
                    <h3 class="font-medium text-gray-900">{{ business.name }}</h3>
                    <span class="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">available</span>
                  </div>
                  <div class="text-sm text-gray-600 space-y-1">
                    <p><strong>Емаил:</strong> {{ business.user?.email || 'N/A' }}</p>
                    <p><strong>Телефон:</strong> {{ business.user?.phone || 'N/A' }}</p>
                    <p><strong>Датум:</strong> {{ formatFullDate(slot.date) }} во {{ formatTime(slot.time) }}</p>
                  </div>
                </div>

                <div class="flex items-center space-x-3 ml-4 flex-shrink-0">
                  <!-- User booking button -->
                  <button
                    v-if="isLoggedIn && !isBusinessOwner"
                    @click="bookSlot(slot)"
                    class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                  >
                    <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
                    </svg>
                    Резервирај
                  </button>

                  <!-- Business owner controls -->
                  <div v-if="isBusinessOwner" class="flex items-center space-x-2">
                    <button
                      @click="editSlot(slot)"
                      class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Уреди
                    </button>
                    <button
                      @click="deleteSlot(slot)"
                      class="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Избриши
                    </button>
                  </div>

                  <!-- Login prompt for non-logged users -->
                  <button
                    v-if="!isLoggedIn"
                    @click="navigateToRoute('/login')"
                    class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Најави се
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="text-center py-8 text-gray-500">
            <svg class="w-12 h-12 mx-auto mb-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
            </svg>
            <p>Нема слободни термини за овој бизнис.</p>
            <p class="text-sm mt-1">Бизнисот сеуште нема додадено слободни термини.</p>
          </div>
        </div>

        <!-- Login Prompt -->
        <div v-if="!isLoggedIn" class="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div class="flex items-center">
            <svg class="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            <div>
              <p class="text-sm font-medium text-yellow-800">Најавете се за да резервирате</p>
              <p class="text-sm text-yellow-700">Мора да бидете најавени за да направите резервација.</p>
            </div>
          </div>
        </div>
        </div>
      </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Contact Info -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div class="space-y-3">
              <div v-if="business.user?.phone" class="flex items-center">
                <svg class="w-5 h-5 text-gray-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>{{ business.user.phone }}</span>
              </div>
              <div v-if="business.user?.email" class="flex items-center">
                <svg class="w-5 h-5 text-gray-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>{{ business.user.email }}</span>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div class="space-y-3">
              <button class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors">
                Book Appointment
              </button>
              <button class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors">
                Call Now
              </button>
              <button class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Gallery Modal -->
    <div
      v-if="galleryModalOpen"
      class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      @click="closeGalleryModal"
    >
      <div class="max-w-4xl max-h-full p-4">
        <img
          :src="selectedGalleryImage"
          alt="Gallery image"
          class="max-w-full max-h-full object-contain"
        />
        <button
          @click="closeGalleryModal"
          class="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
        >
          ×
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBusinessStore } from '../store/business'
import { useAuthStore } from '../store/auth'
import api from '../api'

const route = useRoute()
const router = useRouter()
const businessStore = useBusinessStore()
const authStore = useAuthStore()

// Reactive data
const business = ref(null)
const loading = ref(true)
const error = ref(null)
const galleryModalOpen = ref(false)
const selectedGalleryImage = ref('')
const showReservations = ref(false)
const currentGalleryIndex = ref(0)

// Reservation form data
const showReservationForm = ref(false)
const reservationForm = ref({
  date: '',
  time: ''
})
const submittingReservation = ref(false)
const availableTimes = ref([])
const loadingTimes = ref(false)

// Available slots data
const activeView = ref('available')
const selectedDate = ref('')
const availableSlots = ref([])
const loadingSlots = ref(false)
const showBookingConfirm = ref(false)
const selectedTimeSlot = ref('')
const bookingSlot = ref('')
const submittingBooking = ref(false)
const showQuickBooking = ref(false)
const showAvailableSlots = ref(false)

// Computed properties
const isLoggedIn = computed(() => authStore.isLoggedIn)
const userName = computed(() => authStore.user?.name)
const isBusinessOwner = computed(() => {
  return business.value && authStore.user && business.value.user_id === authStore.user.id
})

// Methods
const navigateToRoute = (routePath) => {
  router.push(routePath)
}

const goBack = () => {
  router.push('/')
}

const fetchBusinessDetail = async () => {
  loading.value = true
  error.value = null

  console.log('Fetching business detail for ID:', route.params.id)

  try {
    business.value = await businessStore.fetchBusinessDetail(route.params.id)
    console.log('Business loaded:', business.value)
    console.log('Business ID:', business.value?.id)
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load business details'
    console.error('Error fetching business detail:', err)
  } finally {
    loading.value = false
  }
}

const openGalleryModal = (image) => {
  selectedGalleryImage.value = image
  galleryModalOpen.value = true
}

const closeGalleryModal = () => {
  galleryModalOpen.value = false
  selectedGalleryImage.value = ''
}

// Helper methods for data handling
const getGalleryImages = () => {
  if (!business.value?.gallery) return []

  // Handle different gallery data formats
  if (Array.isArray(business.value.gallery)) {
    return business.value.gallery.filter(img => img && img.trim())
  }

  if (typeof business.value.gallery === 'string') {
    try {
      const parsed = JSON.parse(business.value.gallery)
      return Array.isArray(parsed) ? parsed.filter(img => img && img.trim()) : []
    } catch {
      return []
    }
  }

  return []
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

const getWorkingHours = () => {
  if (!business.value?.working_hours) return {}

  // Handle different working hours data formats
  if (typeof business.value.working_hours === 'object') {
    return business.value.working_hours
  }

  if (typeof business.value.working_hours === 'string') {
    try {
      return JSON.parse(business.value.working_hours)
    } catch {
      return {}
    }
  }

  return {}
}

const formatDayName = (day) => {
  const dayNames = {
    monday: 'Понеделник',
    tuesday: 'Вторник',
    wednesday: 'Среда',
    thursday: 'Четврток',
    friday: 'Петок',
    saturday: 'Сабота',
    sunday: 'Недела'
  }

  return dayNames[day] || day
}

const formatWorkingHours = (hours) => {
  // If hours is not an object or is null, return closed
  if (!hours || typeof hours !== 'object') {
    return 'Затворено'
  }

  // Check if business is closed
  if (hours.closed === true || hours.closed === 'true') {
    return 'Затворено'
  }

  // Check if open and close times are available
  if (!hours.open || !hours.close || hours.open === '' || hours.close === '') {
    return 'Затворено'
  }

  // Format as simple time range: "09:00 - 17:00"
  return `${hours.open} - ${hours.close}`
}

const getReservationStatusClass = (status) => {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-800'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'cancelled':
      return 'bg-red-100 text-red-800'
    case 'active':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getReservationStatusText = (status) => {
  switch (status) {
    case 'confirmed':
      return 'Потврдена'
    case 'pending':
      return 'Чека потврда'
    case 'cancelled':
      return 'Откажана'
    case 'active':
      return 'Активна'
    default:
      return status
  }
}

const formatReservationDate = (dateString) => {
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

const getActiveReservations = () => {
  if (!business.value?.reservations) return []

  // Filter out cancelled reservations
  return business.value.reservations.filter(reservation => reservation.status !== 'cancelled')
}

const getActiveReservationCount = () => {
  if (!business.value?.reservations) return 0

  // Count only available slots that can be booked
  return business.value.reservations.filter(reservation => reservation.status === 'available').length
}

const previousGalleryImage = () => {
  const images = getGalleryImages()
  if (images.length > 1) {
    currentGalleryIndex.value = currentGalleryIndex.value > 0
      ? currentGalleryIndex.value - 1
      : images.length - 1
  }
}

const nextGalleryImage = () => {
  const images = getGalleryImages()
  if (images.length > 1) {
    currentGalleryIndex.value = currentGalleryIndex.value < images.length - 1
      ? currentGalleryIndex.value + 1
      : 0
  }
}

const submitReservation = async () => {
  if (!reservationForm.value.date || !reservationForm.value.time) {
    alert('Please select both date and time')
    return
  }

  if (!business.value || !business.value.id) {
    alert('Business information is not available. Please refresh the page and try again.')
    return
  }

  submittingReservation.value = true

  console.log('Submitting reservation with data:', {
    business_id: business.value.id,
    date: reservationForm.value.date,
    time: reservationForm.value.time
  })

  try {
    const response = await api.post('/reservations', {
      business_id: business.value.id,
      date: reservationForm.value.date,
      time: reservationForm.value.time
    })

    console.log('Reservation response:', response.data)
    alert('Reservation submitted successfully! The business owner will review your request.')
    showReservationForm.value = false

    // Reset form
    reservationForm.value = { date: '', time: '' }

    // Optionally refresh business data to show updated reservation count
    await fetchBusinessDetail()

  } catch (error) {
    console.error('Error submitting reservation:', error)
    console.error('Error response:', error.response?.data)
    if (error.response?.data?.message) {
      alert(error.response.data.message)
    } else {
      alert('Failed to submit reservation. Please try again.')
    }
  } finally {
    submittingReservation.value = false
  }
}

const toggleReservationForm = () => {
  showReservationForm.value = !showReservationForm.value
}

const logout = () => {
  authStore.logout()
  router.push('/')
}

// Working hours and availability methods
const getMaxSelectableDate = () => {
  // Allow reservations up to 3 months in advance
  const maxDate = new Date()
  maxDate.setMonth(maxDate.getMonth() + 3)
  return maxDate.toISOString().split('T')[0]
}

const onDateChange = async () => {
  // Reset time when date changes
  reservationForm.value.time = ''
  availableTimes.value = []

  if (reservationForm.value.date) {
    loadingTimes.value = true
    try {
      availableTimes.value = await getAvailableTimes()
    } catch (error) {
      console.error('Error loading available times:', error)
      availableTimes.value = []
    } finally {
      loadingTimes.value = false
    }
  }
}

const getAvailableTimes = async () => {
  if (!reservationForm.value.date) {
    return []
  }

  try {
    const response = await api.get(`/businesses/${business.value.id}/available-slots?date=${reservationForm.value.date}`)

    if (response.data.success) {
      return response.data.available_slots || []
    } else {
      console.error('Error fetching available slots:', response.data.message)
      return []
    }
  } catch (error) {
    console.error('Error fetching available slots:', error)
    // Fallback to old method if API fails
    return getAvailableTimesFallback()
  }
}

const getAvailableTimesFallback = () => {
  if (!reservationForm.value.date || !business.value?.working_hours) {
    return []
  }

  const selectedDate = new Date(reservationForm.value.date)
  const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase()

  const workingHours = getWorkingHours()
  const dayHours = workingHours[dayOfWeek]

  // If business is closed on this day
  if (!dayHours || dayHours.closed === true || dayHours.closed === 'true' || !dayHours.open || !dayHours.close) {
    return []
  }

  const openTime = dayHours.open
  const closeTime = dayHours.close

  // Generate time slots every hour within working hours
  const times = []
  const [openHour, openMinute] = openTime.split(':').map(Number)
  const [closeHour, closeMinute] = closeTime.split(':').map(Number)

  let currentHour = openHour

  // If opening time has minutes, round up to next hour
  if (openMinute > 0) {
    currentHour += 1
  }

  while (currentHour < closeHour) {
    const timeString = `${currentHour.toString().padStart(2, '0')}:00`
    times.push(timeString)

    // Add 1 hour
    currentHour += 1
  }

  // Add opening time if it's on the hour
  if (openMinute === 0) {
    const openTimeString = `${openHour.toString().padStart(2, '0')}:00`
    if (!times.includes(openTimeString)) {
      times.unshift(openTimeString)
    }
  }

  return times
}

const isBusinessOpenOnDate = (dateString) => {
  if (!dateString || !business.value?.working_hours) {
    return false
  }

  const date = new Date(dateString)
  const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase()

  const workingHours = getWorkingHours()
  const dayHours = workingHours[dayOfWeek]

  // Check if business is open on this day
  return dayHours && dayHours.closed !== true && dayHours.closed !== 'true' && dayHours.open && dayHours.close
}

// Available slots methods
const loadAvailableSlots = async () => {
  loadingSlots.value = true
  try {
    // Get ALL available slots created by the business owner
    const response = await api.get(`/businesses/${business.value.id}/all-available-slots`)

    if (response.data.success) {
      availableSlots.value = response.data.available_slots || []
    } else {
      console.error('Error fetching available slots:', response.data.message)
      availableSlots.value = []
    }
  } catch (error) {
    console.error('Error loading available slots:', error)
    availableSlots.value = []
  } finally {
    loadingSlots.value = false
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

  submittingBooking.value = true

  try {
    const response = await api.post('/reservations', {
      business_id: business.value.id,
      date: slot.date,
      time: formatTime(slot.time) // Ensure time is in H:i format without seconds
    })

    alert('Резервацијата е успешно креирана! Бизнисот ќе ја разгледа вашата барање.')

    // Refresh available slots to remove the booked slot
    await loadAvailableSlots()

    // Refresh business data to show updated reservation count
    await fetchBusinessDetail()

  } catch (error) {
    console.error('Error booking slot:', error)
    if (error.response?.data?.message) {
      alert(error.response.data.message)
    } else if (error.response?.data?.errors) {
      // Show validation errors
      const errors = Object.values(error.response.data.errors).flat()
      alert('Грешка при валидација:\n' + errors.join('\n'))
    } else {
      alert('Грешка при резервирање на терминот. Обидете се повторно.')
    }
  } finally {
    submittingBooking.value = false
  }
}

const formatSelectedDate = () => {
  if (!selectedDate.value) return ''

  const date = new Date(selectedDate.value)
  return date.toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.getDate().toString().padStart(2, '0')
}

const formatDayOfWeek = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const dayNames = ['Недела', 'Понеделник', 'Вторник', 'Среда', 'Четврток', 'Петок', 'Сабота']
  return dayNames[date.getDay()]
}

const formatFullDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatMonthYear = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const monthNames = ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември']
  return `${monthNames[date.getMonth()]} ${date.getFullYear()}`
}

const editSlot = (slot) => {
  // TODO: Implement slot editing functionality
  alert('Уредување на термин - функцијата сеуште не е имплементирана')
}

const deleteSlot = async (slot) => {
  if (!confirm('Дали сте сигурни дека сакате да го избришете овој слободен термин?')) {
    return
  }

  try {
    const response = await api.delete(`/reservations/${slot.id}`)

    if (response.data.success) {
      alert('Терминот е успешно избришан!')
      // Refresh available slots
      await loadAvailableSlots()
    } else {
      alert('Грешка при бришење на терминот.')
    }
  } catch (error) {
    console.error('Error deleting slot:', error)
    alert('Грешка при бришење на терминот.')
  }
}

// Initialize
onMounted(async () => {
  await fetchBusinessDetail()
  // Load available slots when component mounts
  await loadAvailableSlots()
})
</script>

<style scoped>
/* Additional styles if needed */
</style>
