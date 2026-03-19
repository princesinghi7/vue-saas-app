<script setup>
import { ref } from 'vue'
import Dashboard from './components/Dashboard.vue'
import Login from './components/Login.vue'

const isLoggedIn = ref(false)
</script>

<template>
  <Login v-if="!isLoggedIn" @login="isLoggedIn = true" />
  <Dashboard v-else />
</template>