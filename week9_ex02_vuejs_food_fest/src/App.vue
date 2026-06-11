<template>
  <div class="container">
    <header>
      <h1>Cape Town Food Fest</h1>

      <p>
        A weekend of food, music and unforgettable experiences.
      </p>
    </header>

    <div class="tickets">
      <TicketCard
        v-for="ticket in tickets"
        :key="ticket.name"
        :ticket="ticket"
      />
    </div>
  </div>
</template>

<script setup>
import TicketCard from './components/TicketCard.vue'

const tickets = [
  {
    name: 'Bronze',
    price: 150,
    description: 'Entry level ticket',
    benefits: [
      'Festival Entry',
      'Live Music'
    ],
    featured: false
  },

  {
    name: 'Silver',
    price: 300,
    description: 'Most popular option',
    benefits: [
      'Festival Entry',
      'VIP Seating',
      'Live Music'
    ],
    featured: true
  },

  {
    name: 'Gold',
    price: 500,
    description: 'Premium experience',
    benefits: [
      'Festival Entry',
      'VIP Seating',
      'Meet Chefs',
      'Free Drinks'
    ],
    featured: false
  }
]
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.container {
  padding: 20px;
}

header {
  text-align: center;
  margin-bottom: 30px;
}

.tickets {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
</style> 