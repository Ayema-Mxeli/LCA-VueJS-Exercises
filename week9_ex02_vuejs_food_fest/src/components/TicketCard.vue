<!-- TicketCard.vue -->
<template>
  <div class="card" :class="{ featured: ticket.featured }">
    <h2>{{ ticket.name }}</h2>

    <h3>R{{ ticket.price }}</h3>

    <p>{{ ticket.description }}</p>

    <ul>
      <li v-for="benefit in ticket.benefits" :key="benefit">
        {{ benefit }}
      </li>
    </ul>

    <button @click="toggleFavourite">
      {{ favourite ? '❤️ Favourite' : '🤍 Add Favourite' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  ticket: Object
})

const favourite = ref(false)

function toggleFavourite() {
  favourite.value = !favourite.value
}
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 12px;
}

.featured {
  border: 3px solid orange;
  transform: scale(1.05);
}
</style> 