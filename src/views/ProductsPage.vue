<script setup>
import { productStore } from '@/stores/products'
import DisplayProduct from '@/components/DisplayProduct.vue'
import { loginStore } from '@/stores/login'
import { cartstore } from '@/stores/cart'
import { onMounted, ref } from 'vue'
import { debounce } from '@/utils/debounce'
import { useToast } from 'vue-toastification'
import { useThrottleFn } from '@vueuse/core'
const toast = useToast()
const login = loginStore()
const prod_Store = productStore()
const productsFiltered = ref([])
const cartStore = cartstore()
const profile = ref(false)

onMounted(async () => {
  if (login.currentUser) {
    await cartStore.fetchCart()
  }
})
onMounted(async () => {
  await prod_Store.fetchProducts()
  productsFiltered.value = [...prod_Store.products]
})

async function handleLogout() {
  await login.logout()
}

function filterproducts(event) {
  const val = event.target.value.toLowerCase()
  if (!val) {
    productsFiltered.value = [...prod_Store.products]
    return
  }
  productsFiltered.value = prod_Store.products.filter((product) =>
    product.name.toLowerCase().includes(val),
  )
}

const searchproducts = debounce(filterproducts, 1000)

function tocart(product) {
  if (!login.loggedin) {
    toast.error('Login to add items to cart', { timeout: 1000 })
    return
  }
  if (product.stock <= 0) {
    toast.error(`${product.name} out of stock`, { timeout: 1000 })
    return
  }
  cartStore.addtocart(product)
}

const throttleTocart = useThrottleFn(tocart, 1000)
</script>

<template>
  <v-app-bar color="brown-lighten-5" elevation="2">
    <v-toolbar-title class="text-h4 text-center">Furniture Store</v-toolbar-title>
    <v-spacer />
    <div class="d-flex align-center ga-3">
      <v-text-field
        label="Search products"
        @input="searchproducts"
        prepend-inner-icon="mdi-magnify"
        variant="solo-filled"
        density="compact"
        hide-details
        style="width: 250px"
      />
      <v-btn
        color="brown-darken-3"
        v-if="login.loggedin && login.currentUser.role === 'admin'"
        to="/manageproducts"
        variant="outlined"
      >
        <v-icon start>mdi-pencil-box</v-icon>Manage Products
      </v-btn>
      <v-btn color="brown-darken-3" variant="outlined" to="/cart"
        ><v-icon class="mr-2">mdi-cart</v-icon> View Cart
      </v-btn>
      <v-btn
        color="brown-darken-3"
        variant="outlined"
        v-if="login.loggedin"
        v-on:click="profile = true"
      >
        <v-icon class="mr-2">mdi-account</v-icon> Profile
      </v-btn>
      <v-btn color="brown-darken-3" variant="outlined" v-if="!login.loggedin" to="/login">
        <v-icon class="mr-2">mdi-login</v-icon> Login
      </v-btn>
      <v-btn color="brown-darken-3" variant="outlined" v-if="login.loggedin" @click="handleLogout">
        <v-icon class="mr-2">mdi-logout</v-icon> LogOut
      </v-btn>
    </div>
  </v-app-bar>
  <v-main>
    <v-container class="d-flex flex-wrap justify-center ga-6 py-8">
      <DisplayProduct
        v-for="product in productsFiltered"
        :key="product.id"
        :product="product"
        :cartbutton="true"
        @addtocart="throttleTocart(product)"
      >
      </DisplayProduct>
    </v-container>
  </v-main>

  <v-dialog v-model="profile" max-width="400px">
    <v-card>
      <v-card-title class="text-h4"> User Info </v-card-title>
      <v-card-text>
        <p>
          <strong> ID : </strong>
          {{ login.currentUser.id }}
        </p>
        <p>
          <strong> Username : </strong>
          {{ login.currentUser.username }}
        </p>
        <p>
          <strong> Role : </strong>
          {{ login.currentUser.role }}
        </p>
      </v-card-text>
      <v-card-actions>
        <v-btn color="red" v-on:click="profile = false"> Close </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
