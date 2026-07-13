<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { loginStore } from './stores/login'
import { cartstore } from './stores/cart'
const login = loginStore()
const cartStore = cartstore()
onMounted(async () => {
  if (login.currentUser) {
    await cartStore.fetchCart()
  }
})
</script>

<template>
  <v-app class="bg-beige">
    <RouterView />
  </v-app>
</template>

<style scoped>
.bg-beige {
  background-color: #f8f4ec;
}
</style>
