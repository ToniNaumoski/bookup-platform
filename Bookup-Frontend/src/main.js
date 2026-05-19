import { createApp } from "vue";
import "./style.css";
import "leaflet/dist/leaflet.css";
import { createPinia } from "pinia";
import router from "./router";
import App from "./App.vue";
import i18n from './locales/i18n';
import { initializeInterceptorAuth } from './api'
import { useAuthStore } from './store/auth'

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);
app.use(i18n);
initializeInterceptorAuth()

// Initialize auth store from localStorage
const authStore = useAuthStore();
authStore.initializeStore();

app.mount("#app");
app.config.globalProperties.$router = router
window.router = router
