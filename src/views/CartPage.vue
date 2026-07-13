<script setup>
import { cartstore } from '@/stores/cart'
import { useThrottleFn } from '@vueuse/core'
import { ref } from 'vue'
const cartStore = cartstore()
console.log(cartStore)

const throttleIncQty = useThrottleFn((product) => {
  cartStore.increaseQuantity(product)
}, 500)

const throttleDecQty = useThrottleFn((product) => {
  cartStore.descreaseQuantity(product)
}, 500)

const removeCartProduct = ref(false)

function deleteconfirm(product) {
  cartStore.deletefromcart(product)
  removeCartProduct.value = false
}
</script>

<template>
  <v-app-bar>
    <v-toolbar-title class="font-weight-bold text-h5"
      ><center>Shopping Cart <v-icon class="ml-3">mdi-cart</v-icon></center></v-toolbar-title
    >

    <v-btn color="brown-darken-2" to="/" variant="flat">
      <v-icon class="mr-2">mdi-home</v-icon>
      Back to home
    </v-btn>
  </v-app-bar>

  <v-main>
    <v-container class="d-flex flex-wrap justify-center ga-6 py-8">
      <v-card
        v-for="product in cartStore.cartitems"
        :key="product.id"
        width="300"
        rounded="xl"
        elevation="3"
      >
        <v-card-title class="text-h5 text-brown-darken-4 font-weight-bold">{{
          product.name
        }}</v-card-title>
        <v-card-item class="text-h6 text-brown-darken-2 font-weight-bold">{{
          $currency(product.price)
        }}</v-card-item>
        <v-card-text class="text-grey-darken-4">
          Description:
          {{ product.desc }}
        </v-card-text>

        <v-card-text class="d-flex justify-center align-center">
          <v-chip>
            <v-btn variant="text" class="qty-btn" @click="throttleDecQty(product)"> − </v-btn>

            <span class="qty">
              Qty :
              {{ product.quantity }}
            </span>

            <v-btn
              variant="text"
              class="qty-btn"
              @click="throttleIncQty(product)"
              :disabled="product.stock == 0"
            >
              +
            </v-btn>
          </v-chip>
        </v-card-text>
        <v-spacer></v-spacer>
        <v-dialog v-model="removeCartProduct" max-width="450px">
          <v-card>
            <v-card-title class="text-center pt-4 np"
              >Want to remove the item from cart ?</v-card-title
            >
            <v-card-actions class="justify-center mb-10 gap-4">
              <v-btn color="yellow" variant="flat" v-on:click="removeCartProduct = false">
                No
              </v-btn>
              <v-btn
                color="red"
                variant="flat"
                v-on:click="deleteconfirm(product)"
                max-width="150px"
              >
                Yes
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-card-actions class="justify-center">
          <v-btn color="red" variant="tonal" v-on:click="removeCartProduct = true"
            ><v-icon>mdi-delete-forever</v-icon>Remove from cart</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-container>
    <v-container class="text-center mt-6">
      <div class="text-subtitle-1 text-grey-darken-4 font-weight-bold">Cart Total</div>

      <div class="text-h5 font-weight-bold text-green-darken-2">
        {{ $currency(cartStore.total) }}
      </div>
    </v-container>
    <div>
      <center></center>
    </div>
  </v-main>
</template>

<style scoped>
.qty-btn {
  min-width: 24px;
  padding: 0;
  font-size: 28px;
  font-weight: 400;
}

.qty {
  margin: 0 8px;
  font-size: 18px;
  font-weight: 400;
}
</style>
