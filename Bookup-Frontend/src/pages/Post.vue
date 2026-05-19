<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
    <div v-if="user">
      <p>Welcome, {{ user }}</p>
    </div>
    <h1 class="text-3xl font-bold mb-6">Latest Blog Posts</h1>
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <!-- Loop through your blog posts -->
      <div
        v-if="!loading"
        v-for="post in posts.data"
        :key="post.id"
        class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
      >
        <div class="p-4">
          <h2 class="text-xl font-semibold mb-2 line-clamp-2">
            {{ post.title }}
          </h2>
          <p class="text-gray-600 text-sm line-clamp-3 mb-4">{{ post.body }}</p>
          <div class="flex flex-col sm:flex-row gap-2 mt-2">
            <router-link
              class="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center"
              :to="`/posts/${post.id}`"
            >
              Edit Post
            </router-link>
            <button
              @click="deletePost(post.id)"
              class="bg-red-600 text-white px-4 py-2 rounded w-full sm:w-auto"
            >
              Delete Post
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Loading State -->
    <div v-if="loading" class="text-center py-4">
      <p>Loading posts...</p>
    </div>
    <!-- Pagination -->
    <Pagination
      v-if="posts && posts.links"
      :data="posts"
      @pagination-change-page="fetchPosts"
      class="mt-6 flex justify-center"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import api from "../api";
import { useAuthStore } from "./../store/auth";
const auth = useAuthStore();
const user = computed(() => auth.user)
const posts = ref([]);
const pagination = ref({});

const loading = ref(false);
import Pagination from 'laravel-vue-pagination';


function fetchPosts(page = 1) {
  loading.value = true;
  api.get(`/posts?page=${page}`)
    .then((response) => {
      if (response.data.data) {
        posts.value = response.data.data;
      }
    })
    .catch((error) => {
      if (error.response && error.response.status === 422) {
        const serverErrors = error.response.data.errors;
        for (const field in serverErrors) {
          errors.value[field] = serverErrors[field][0]; // show first error per field
        }
      } else {
        console.error("Unexpected error:", error);
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function deletePost(id) {
  if (!confirm("Are you sure you want to delete this post?")) {
    return;
  }
  api
    .delete(`/posts/${id}`)
    .then((response) => {
      console.log(response.data);
      if (response.data) {
        fetchPosts();
      }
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
onMounted(() => {
  fetchPosts();
});
</script>
