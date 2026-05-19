<template>
  <div class="max-w-2xl mx-auto p-4 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-4">Направи резервација</h2>

    <!-- Избери датум -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-2">Датум на резервација:</label>
      <input
        type="date"
        :min="minDate"
        :max="maxDate"
        v-model="reservationDate"
        class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <!-- Избери време - Custom Time Picker -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-2">Време:</label>
      <div class="flex space-x-2">
        <!-- Hours -->
        <select
          v-model="selectedHour"
          class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option v-for="hour in hours" :key="hour" :value="hour">
            {{ hour.toString().padStart(2, '0') }}
          </option>
        </select>

        <span class="self-center text-lg font-bold">:</span>

        <!-- Minutes -->
        <select
          v-model="selectedMinute"
          class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option v-for="minute in minutes" :key="minute" :value="minute">
            {{ minute.toString().padStart(2, '0') }}
          </option>
        </select>
      </div>
      <div class="text-sm text-gray-600 mt-1">
        Избрано време: {{ formattedTime }}
      </div>
    </div>

    <!-- Дугме за резервација -->
    <button
      @click="makeReservation"
      class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors mb-6"
      :disabled="isLoading"
    >
      {{ isLoading ? 'Се процесира...' : '+ Додај слободен термин' }}
    </button>

    <!-- Приказ на направени резервации -->
    <div v-if="reservations.length" class="mt-6">
      <h3 class="text-xl font-semibold mb-2">Креирани термини:</h3>
      <ul class="space-y-2">
        <li v-for="(res, index) in reservations" :key="index" class="relative m-4 p-4 border rounded bg-gray-50">
          <div class="font-medium">{{ formatDate(res.date) }} во {{ res.time }}</div>
          <div class="text-sm text-gray-600 mt-1">
            <span :class="getStatusClass(res.status)">
              {{ getStatusText(res.status) }}
            </span>
          </div>
          <button
            v-if="res.status === 'pending'"
            @click="confirmReservation(res.id, index)"
            class="absolute top-1 right-1 bg-green-500 text-white text-xs px-2 py-1 rounded hover:bg-green-600 mr-16"
            :disabled="isLoading"
          >
            Потврди
          </button>
          <button
            @click="cancelReservation(res.id, index)"
            class="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
            :disabled="isLoading"
          >
            Откажи
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from "../../api";

// Датумите за следниот месец
const today = new Date()
const minDate = today.toISOString().split('T')[0]

const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate())
const maxDate = new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 2, nextMonth.getDate() - 1)
  .toISOString()
  .split('T')[0]

// Реактивни променливи
const reservationDate = ref(minDate)
const selectedHour = ref(9)
const selectedMinute = ref(0)
const reservations = ref([])
const isLoading = ref(false)
const errors = ref({})

// Time options
const hours = Array.from({ length: 24 }, (_, i) => i) // All 24 hours (0-23)
const minutes = [0, 15, 30, 45] // 15-minute intervals

// Computed property for formatted time
const formattedTime = computed(() => {
  const hour = selectedHour.value.toString().padStart(2, '0')
  const minute = selectedMinute.value.toString().padStart(2, '0')
  return `${hour}:${minute}`
})

// Format date for display
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('mk-MK', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Get status class for display
const getStatusClass = (status) => {
  switch (status) {
    case 'confirmed':
      return 'text-green-600 font-medium'
    case 'pending':
      return 'text-yellow-600 font-medium'
    case 'cancelled':
      return 'text-red-600 font-medium'
    default:
      return 'text-gray-600'
  }
}

// Get status text for display
const getStatusText = (status) => {
  switch (status) {
    case 'confirmed':
      return '✓ Потврдена'
    case 'pending':
      return '⏳ Чека потврда'
    case 'cancelled':
      return '✗ Откажана'
    default:
      return status
  }
}

// Load reservations from API
const loadReservations = async () => {
  try {
    isLoading.value = true
    const response = await api.get("/reservations")
    reservations.value = response.data.reservations || []
  } catch (error) {
    console.error("Error loading reservations:", error)
  } finally {
    isLoading.value = false
  }
}

// Функција за креирање резервација
const makeReservation = async () => {
  try {
    isLoading.value = true
    errors.value = {}

    const newReservation = {
      date: reservationDate.value,
      time: formattedTime.value,
    }

    console.log('Creating reservation with data:', newReservation)

    // Check for existing reservation locally
    const exists = reservations.value.some(
      r => r.date === newReservation.date && r.time === newReservation.time
    )

    if (exists) {
      alert("Времето е веќе резервирано!")
      isLoading.value = false
      return
    }

    // Send to API
    const response = await api.post("/reservations", newReservation)

    // Add the new reservation with ID from response
    reservations.value.push({
      id: response.data.reservation?.id || response.data.id,
      date: newReservation.date,
      time: newReservation.time,
      status: 'pending'
    })

    alert("Резервацијата е успешно креирана!")
  } catch (error) {
    console.error("Error creating reservation:", error)

    if (error.response && error.response.status === 422) {
      const serverErrors = error.response.data.errors
      errors.value = serverErrors
      alert("Грешка во формата: " + Object.values(serverErrors).flat().join("\n"))
    } else {
      alert("Грешка при креирање на резервација!")
    }
  } finally {
    isLoading.value = false
  }
}

// Функција за потврдување резервација
const confirmReservation = async (id, index) => {
  try {
    isLoading.value = true
    await api.put(`/reservations/${id}/confirm`)
    reservations.value[index].status = 'confirmed'
    alert("Резервацијата е потврдена!")
  } catch (error) {
    console.error("Error confirming reservation:", error)
    alert("Грешка при потврдување на резервацијата!")
  } finally {
    isLoading.value = false
  }
}

// Функција за откажување резервација
const cancelReservation = async (id, index) => {
  try {
    isLoading.value = true
    await api.put(`/reservations/${id}/cancel`)
    reservations.value[index].status = 'cancelled'
    alert("Резервацијата е откажана!")
  } catch (error) {
    console.error("Error canceling reservation:", error)
    alert("Грешка при откажување на резервацијата!")
  } finally {
    isLoading.value = false
  }
}

// Load reservations when component mounts
onMounted(() => {
  loadReservations()
})
</script>

<style scoped>
/* можеш да додадеш дополнителни стилови по желба */
select {
  min-width: 80px;
}
</style>
