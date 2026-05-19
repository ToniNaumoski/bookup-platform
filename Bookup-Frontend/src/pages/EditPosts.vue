<template>
    <div v-if="user" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
      <p>Welcome, {{ user }}</p>
    </div>
  <h1 class="text-3xl font-bold mb-6 text-center">Add Blog Posts</h1>
  <!-- Loop through your blog posts -->
  <form v-if="!loading" @submit.prevent="handleSubmit" class="max-w-md mx-auto">
    <DynamicForm
      :fields="fields"
      :model="form"
      :errors="errors"
      @update:model="(val) => (form = val)"
    />
    <button
      type="submit"
      class="bg-blue-600 text-white px-4 py-2 rounded mt-2 w-full"
    >
      Create Post
    </button>
  </form>
  <div v-if="loading" class="text-center py-4">
      <p>Loading post...</p>
    </div>
  <p
    v-if="successMessage"
    class="text-green-600 font-medium text-center mx-auto w-fit"
  >
    {{ successMessage }}
  </p>
</template>
<script setup>
import { ref, onMounted, computed } from "vue";
import DynamicForm from "../components/Shared/DynamicForm.vue";
import api from "../api";
const errors = ref({});
const successMessage = ref("");
import { useRoute } from "vue-router";
import { useRouter } from "vue-router";
import { useAuthStore } from "./../store/auth";
const auth = useAuthStore();
const user = computed(() => auth.user)
const route = useRoute();
const router = useRouter();
const form = ref({
  title: "",
  body: "",
});
const loading = ref(false);

const fields = [
  {
    name: "title",
    label: "Add Post Title",
    type: "text",
    placeholder: "Add Post Title",
    required: true,
    minLength: 8,
    title: "Enter a valid email (e.g., user@example.com)",
  },
  {
    name: "body",
    label: "Add Post Content",
    type: "textarea",
    placeholder: "Add Post Content",
    required: true,
    minLength: 35,
    maxLength: 1200,
    title: "Add Post Content",
  },
];
function handleSubmit() {
  let apiForm = null;
  if (route.params.id) {
    apiForm = api.put(`/posts/${route.params.id}`, form.value);
  } else {
    apiForm = api.post("/posts", form.value);
  }
  apiForm
    .then((response) => {
      successMessage.value = response.data.message;
      setTimeout(() => {
        successMessage.value = "";
        router.push("/posts");
      }, 1000);
    })
    .catch((error) => {
      if (error.response && error.response.status === 422) {
        const serverErrors = error.response.data.errors;
        for (const field in serverErrors) {
          errors.value[field] = serverErrors[field][0]; // Show the first error per field
        }
      } else {
        console.error("Unexpected error:", error);
      }
    });
}

function fetchPosts() {
  loading.value = true;
  api.get(`/posts/${route.params.id}`).then((response) => {
    console.log(response.data.data);
    if (response.data.data) {
      form.value = response.data.data;
    }
  }).catch((error) => {
      if (error.response && error.response.status === 422) {
        const serverErrors = error.response.data.errors;
        for (const field in serverErrors) {
          errors.value[field] = serverErrors[field][0]; // Show the first error per field
        }
      } else {
        console.error("Unexpected error:", error);
      }
  }) .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  if (route.params.id) {
    fetchPosts();
  }
});
</script>
