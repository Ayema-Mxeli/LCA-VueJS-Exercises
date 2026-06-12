<template>
  <div class="container">
    <h1>Cooking Masterclass Checkout</h1>

    <div class="layout">
      <!-- Catalogue -->
      <div class="catalogue">
        <h2>Courses</h2>

        <div
          v-for="course in courses"
          :key="course.id"
          class="course-card"
        >
          <h3>{{ course.name }}</h3>

          <p>{{ course.description }}</p>

          <p>R{{ course.price }}</p>

          <p v-if="course.soldOut" class="sold-out">
            Sold Out
          </p>

          <button
            @click="addToCart(course)"
            :disabled="course.soldOut"
          >
            Add To Cart
          </button>
        </div>
      </div>

      <!-- Cart -->
      <div class="cart">
        <h2>Shopping Cart</h2>

        <div v-if="cart.length === 0">
          Cart is empty
        </div>

        <div
          v-for="item in cart"
          :key="item.id"
          class="cart-item"
        >
          <h3>{{ item.name }}</h3>

          <p>R{{ item.price }}</p>

          <input
            type="number"
            min="1"
            v-model.number="item.quantity"
          />

          <p>
            Total:
            R{{ item.price * item.quantity }}
          </p>

          <button @click="removeItem(item.id)">
            Remove
          </button>
        </div>

        <hr>

        <p>Subtotal: R{{ subtotal.toFixed(2) }}</p>

        <p>Tax (15%): R{{ tax.toFixed(2) }}</p>

        <h3>Total: R{{ total.toFixed(2) }}</h3>

        <button
          v-if="cart.length"
          @click="clearCart"
        >
          Clear Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"

const courses = ref([
  {
    id: 1,
    name: "Italian Cooking",
    description: "Learn authentic pasta dishes.",
    price: 750,
    soldOut: false
  },
  {
    id: 2,
    name: "Baking Essentials",
    description: "Master cakes and pastries.",
    price: 650,
    soldOut: false
  },
  {
    id: 3,
    name: "Sushi Workshop",
    description: "Create restaurant quality sushi.",
    price: 900,
    soldOut: true
  },
  {
    id: 4,
    name: "BBQ Masterclass",
    description: "Outdoor grilling techniques.",
    price: 800,
    soldOut: false
  }
])

const cart = ref([])

function addToCart(course) {
  const existing = cart.value.find(
    item => item.id === course.id
  )

  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      ...course,
      quantity: 1
    })
  }
}

function removeItem(id) {
  cart.value = cart.value.filter(
    item => item.id !== id
  )
}

function clearCart() {
  cart.value = []
}

const subtotal = computed(() => {
  return cart.value.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  )
})

const tax = computed(() => {
  return subtotal.value * 0.15
})

const total = computed(() => {
  return subtotal.value + tax.value
})
</script>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

.container {
  padding: 20px;
}

.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}

.course-card,
.cart-item {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}

.sold-out {
  color: red;
  font-weight: bold;
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>  