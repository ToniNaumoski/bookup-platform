// src/axios.js
import axios from "axios";
import { useAuthStore } from './store/auth'

// Get store instance directly (outside of component context)
let authStore = null

// Function to initialize the store when app starts
export const initializeInterceptorAuth = () => {
  authStore = useAuthStore()
}
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // adjust as needed
});
//Add a request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("userToken"); // assuming you store token here
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    // Any status code within the range of 2xx will trigger this
    return response
  },
  (error) => {
    // Any status codes outside the range of 2xx cause this to trigger
    if (error.response) {
      const status = error.response.status

      if (status === 401) {
        // Redirect to login for unauthorized access
        console.warn('Unauthorized - redirecting to login')
        redirectToLogin('Your session has expired. Please log in again.')
      } else if (status === 403) {
        console.warn('Forbidden - not allowed')
      } else if (status === 500) {
        // Redirect to login for server errors
        console.error('Server error - redirecting to login')
        redirectToLogin('Your session has expired. Please log in again.')
      }
    } else {
      console.error('Network error or no response received')
    }

    return Promise.reject(error)
  }
)

// Helper function to handle login redirect with message
function redirectToLogin(message) {
  if (authStore && authStore.logout) {
    authStore.logout()
  }
  // For now, just log the message - components can handle redirects as needed
  console.log('Redirecting to login:', message)
}


export default api;
