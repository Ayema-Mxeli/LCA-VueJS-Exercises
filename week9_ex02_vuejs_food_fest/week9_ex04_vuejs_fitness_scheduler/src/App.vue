<template>
  <div class="container">
    <h1>FlexZone Fitness Scheduler</h1>

    <form @submit.prevent="addSession" class="form">
      <input
        v-model="newSession.name"
        placeholder="Class Name"
      />

      <input
        v-model="newSession.coach"
        placeholder="Coach Name"
      />

      <input
        type="date"
        v-model="newSession.date"
      />

      <input
        type="time"
        v-model="newSession.time"
      />

      <input
        type="number"
        v-model="newSession.capacity"
        placeholder="Capacity"
      />

      <button type="submit">
        Add Session
      </button>
    </form>

    <p v-if="errorMessage" class="error">
      {{ errorMessage }}
    </p>

    <h2>Total Sessions: {{ totalSessions }}</h2>

    <div v-if="sessions.length === 0">
      <p>No sessions scheduled.</p>
    </div>

    <div v-else>
      <div
        v-for="(session, index) in sessions"
        :key="index"
        class="card"
      >
        <h3>{{ session.name }}</h3>

        <p><strong>Coach:</strong> {{ session.coach }}</p>

        <p><strong>Date:</strong> {{ session.date }}</p>

        <p><strong>Time:</strong> {{ session.time }}</p>

        <p><strong>Capacity:</strong> {{ session.capacity }}</p>

        <button @click="deleteSession(index)">
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      sessions: [],

      newSession: {
        name: '',
        coach: '',
        date: '',
        time: '',
        capacity: ''
      },

      errorMessage: ''
    }
  },

  computed: {
    totalSessions() {
      return this.sessions.length
    }
  },

  methods: {
    addSession() {
      if (
        !this.newSession.name ||
        !this.newSession.coach ||
        !this.newSession.date ||
        !this.newSession.time ||
        !this.newSession.capacity
      ) {
        this.errorMessage =
          'Please complete all fields.'
        return
      }

      this.sessions.push({
        ...this.newSession
      })

      this.newSession = {
        name: '',
        coach: '',
        date: '',
        time: '',
        capacity: ''
      }

      this.errorMessage = ''
    },

    deleteSession(index) {
      this.sessions.splice(index, 1)
    }
  }
}
</script>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

.container {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

.form {
  display: grid;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  padding: 10px;
}

button {
  padding: 10px;
  cursor: pointer;
}

.card {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
}

.error {
  color: red;
}
</style> 