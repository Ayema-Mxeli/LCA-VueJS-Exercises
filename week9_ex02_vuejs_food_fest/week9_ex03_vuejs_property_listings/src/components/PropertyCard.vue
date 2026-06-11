<template>
  <div class="card">
    <div class="image-container">
      <img :src="property.image" :alt="property.title">

      <span
        v-if="!property.available"
        class="badge"
      >
        Not Available
      </span>
    </div>

    <h2>{{ property.title }}</h2>

    <p>{{ property.location }}</p>

    <p>R{{ property.price }}</p>

    <p>{{ property.type }}</p>

    <button @click="$emit('bookmark', property.id)">
      {{ property.bookmarked ? '★ Bookmarked' : '☆ Bookmark' }}
    </button>
  </div>
</template>

<script>
export default {
  props: {
    property: Object
  }
};
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  padding: 10px;
}

img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.image-container {
  position: relative;
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: red;
  color: white;
  padding: 5px 10px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}
</style>  