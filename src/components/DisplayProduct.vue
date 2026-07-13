<script setup>
import { watch } from 'vue'
import { useToast } from 'vue-toastification'
const emit = defineEmits(['addtocart'])

const { product } = defineProps({
  product: {
    type: Object,
    required: true,
  },
  cartbutton: {
    type: Boolean,
    default: false,
  },
  deletebutton: {
    type: Boolean,
    default: false,
  },
  stock: {
    type: Boolean,
    default: true,
  },
  quantity: {
    type: Boolean,
    default: false,
  },
})

const toast = useToast()

watch(
  () => product.stock,
  (newStock) => {
    if (newStock == 0) {
      toast.warning(`${product.name} is now out of stock`, { timeout: 1000 })
    }
  },
)
</script>
<template>
  <v-container max-width="300px">
    <v-card :disabled="product.stock === 0">
      <v-card-title class="text-h5 text-brown-darken-4 font-weight-bold">
        {{ product.name }}
      </v-card-title>

      <v-card-item class="text-h6 text-brown-darken-2 font-weight-bold">
        <strong>Price : </strong>{{ $currency(product.price) }}
      </v-card-item>
      <v-card-item class="text-grey-darken-4">
        <strong>Description:</strong>
        {{ product.desc }}
      </v-card-item>
      <v-card-item v-if="stock" class="text-brown">
        <v-chip v-if="product.stock === 0"> Out of stock </v-chip>
        <v-chip v-else>
          <strong>Stock : </strong>
          <span class="text-brown-darken-4">{{ product.stock }}</span>
        </v-chip>
      </v-card-item>

      <p v-if="quantity">
        <strong>Qty :</strong>
        {{ product.quantity }}
      </p>

      <v-card-actions>
        <v-btn
          v-if="cartbutton"
          color="brown-darken-1"
          variant="flat"
          @click="emit('addtocart', product)"
          ><v-icon class="mr-2"> mdi-cart-plus</v-icon>Add to cart</v-btn
        >
        <slot name="manageprod"></slot>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
