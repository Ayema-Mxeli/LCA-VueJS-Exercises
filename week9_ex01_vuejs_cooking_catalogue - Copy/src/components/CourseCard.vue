<template>
  <div class="card">
    <h2>{{ course.title }}</h2>
    <p><strong>Chef:</strong> {{ course.chef }}</p>
    <p><strong>Level:</strong> {{ course.level }}</p>
    <p><strong>Price:</strong> R{{ course.price }}</p>

    <div v-if="!course.available" class="soldout">Sold Out</div>

    <button
      :disabled="!course.available"
      @click="$emit('save', course)"
    >
      Save to Wishlist
    </button>
  </div>
</template>

<script setup>
defineProps({
  course: {
    type: Object,
    required: true
  }
})
</script>

<style>
.card {
  border: 1px solid #ddd;
  padding: 1rem;
  border-radius: 6px;
  background: #fff;
}
.soldout {
  color: red;
  font-weight: bold;
  margin: 0.5rem 0;
}
button {
  background: #007BFF;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}
button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
