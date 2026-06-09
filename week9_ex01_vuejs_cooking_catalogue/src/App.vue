<template>
  <div class="app">
    <header class="header">
      <h1>Cooking Masterclass</h1>
      <div class="wishlist">Wishlist: {{ wishlist.length }}</div>
    </header>

    <main class="catalogue">
      <CourseCard
        v-for="course in courses"
        :key="course.id"
        :course="course"
        @save="addToWishlist"
      />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CourseCard from './components/CourseCard.vue'

const wishlist = ref([])

const courses = ref([
  { id: 1, title: 'Italian Pasta Basics', chef: 'Chef Mario', price: 250, level: 'Beginner', available: true },
  { id: 2, title: 'French Pastry Secrets', chef: 'Chef Amélie', price: 400, level: 'Advanced', available: false },
  { id: 3, title: 'Sushi Mastery', chef: 'Chef Kenji', price: 350, level: 'Intermediate', available: true }
])

function addToWishlist(course) {
  if (!wishlist.value.includes(course.id)) {
    wishlist.value.push(course.id)
  }
}
</script>

<style>
.app {
  font-family: sans-serif;
  padding: 1rem;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.catalogue {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
</style>
