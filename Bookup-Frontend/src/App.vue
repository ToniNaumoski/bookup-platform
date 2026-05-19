<script setup>
import { onMounted, computed } from "vue";
import Navbar from "./components/NavBar/Navbar.vue";
import { useAuthStore } from "./store/auth";
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const auth = useAuthStore();
onMounted(() => {
  auth.initializeStore();
  // const savedLanguage = localStorage.getItem('userLanguage')
  // if (savedLanguage && ['en', 'mk'].includes(savedLanguage)) {
  //   locale.value = savedLanguage
  // } else {
  //   locale.value = 'mk';
  //   localStorage.setItem('userLanguage', 'mk')
  // }
      locale.value = 'mk';
     localStorage.setItem('userLanguage', 'mk')
});
</script>

<template>
  <Navbar />
  <router-view></router-view>
</template>

<style scoped></style>
