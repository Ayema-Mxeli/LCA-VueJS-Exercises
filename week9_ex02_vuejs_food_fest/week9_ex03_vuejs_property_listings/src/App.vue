<template>
  <div class="app">
    <header>
      <h1>Homes & Beyond</h1>
      <p>Total Properties: {{ filteredProperties.length }}</p>
    </header>

    <div class="controls">
      <input
        v-model="search"
        placeholder="Search by title or location"
      />

      <select v-model="sortOrder">
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>

    <div class="grid">
      <PropertyCard
        v-for="property in sortedProperties"
        :key="property.id"
        :property="property"
        @bookmark="toggleBookmark"
      />
    </div>
  </div>
</template>

<script>
import PropertyCard from "./components/PropertyCard.vue";

export default {
  components: {
    PropertyCard
  },

  data() {
    return {
      search: "",
      sortOrder: "low",

      properties: [
        {
          id: 1,
          title: "Sea Point Apartment",
          location: "Cape Town",
          price: 1500,
          type: "Apartment",
          image: "https://picsum.photos/300/200?1",
          available: true,
          bookmarked: false
        },
        {
          id: 2,
          title: "Luxury Villa",
          location: "Camps Bay",
          price: 4500,
          type: "Villa",
          image: "https://picsum.photos/300/200?2",
          available: false,
          bookmarked: false
        },
        {
          id: 3,
          title: "Modern Loft",
          location: "Woodstock",
          price: 2200,
          type: "Loft",
          image: "https://picsum.photos/300/200?3",
          available: true,
          bookmarked: false
        },
        {
          id: 4,
          title: "Beach House",
          location: "Muizenberg",
          price: 3500,
          type: "House",
          image: "https://picsum.photos/300/200?4",
          available: true,
          bookmarked: false
        }
      ]
    };
  },

  computed: {
    filteredProperties() {
      return this.properties.filter(property =>
        property.title
          .toLowerCase()
          .includes(this.search.toLowerCase()) ||
        property.location
          .toLowerCase()
          .includes(this.search.toLowerCase())
      );
    },

    sortedProperties() {
      return [...this.filteredProperties].sort((a, b) =>
        this.sortOrder === "low"
          ? a.price - b.price
          : b.price - a.price
      );
    }
  },

  methods: {
    toggleBookmark(id) {
      const property = this.properties.find(p => p.id === id);
      property.bookmarked = !property.bookmarked;
    }
  }
};
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.app {
  padding: 20px;
}

header {
  text-align: center;
}

.controls {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.controls input,
.controls select {
  padding: 10px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 20px;
}
</style>  