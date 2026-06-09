<script setup>
defineProps({
  count: Number
})
</script>

<template>
  <header>
    <h1>Cooking Masterclass</h1>
    <div class="wishlist">
      Wishlist: {{ count }}
    </div>
  </header>
</template> 