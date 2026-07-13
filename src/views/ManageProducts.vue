<script setup>
import { ref, onMounted } from 'vue'
import { productStore } from '@/stores/products'
import DisplayProduct from '@/components/DisplayProduct.vue'
import { useToast } from 'vue-toastification'

const isEdit = ref(false)
const dialog = ref(false)
const data = ref({
  id: '',
  name: '',
  price: '',
  desc: '',
  stock: '',
})
const prodStore = productStore()

onMounted(() => {
  prodStore.fetchProducts()
})

function add() {
  isEdit.value = false
  data.value = {
    id: '',
    name: '',
    price: '',
    desc: '',
    stock: '',
  }
  dialog.value = true
}

const toast = useToast()

function edit(product) {
  isEdit.value = true
  data.value = Object.assign({}, product)
  dialog.value = true
}

const form = ref()

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) {
    toast.error('Enter valid data')
    return
  }
  if (isEdit.value) {
    await prodStore.update(data.value)
  } else {
    await prodStore.add(data.value)
  }
  dialog.value = false
  form.value.reset()
  data.value = {
    id: '',
    name: '',
    price: '',
    stock: '',
    desc: '',
  }
}

function cancel() {
  form.value.reset()
  dialog.value = false
}

const numberRule = [
  (value) => !!value || 'This field is required',
  (value) => value > 0 || `Can't be less than 1`,
]
const nameRule = [
  (value) => !!value || 'This field is required',
  (value) => value.length >= 2 || 'Minimum length 2 characters',
]
const descRule = [(value) => value.length <= 250 || 'Maximum length 250 characters']
</script>

<template>
  <v-app-bar>
    <v-toolbar-title class="font-weight-bold text-h5">
      <center>Manage Products</center>
    </v-toolbar-title>
    <v-btn color="brown-darken-3" variant="outlined" to="/"
      ><v-icon class="mr-2">mdi-home</v-icon> Back to Products
    </v-btn>
  </v-app-bar>
  <v-main>
    <v-container class="py-8">
      <div class="d-flex justify-center mb-6">
        <center>
          <v-btn color="brown" prepend-icon="mdi-plus" v-on:click="add()">Add New Product</v-btn>
        </center>
      </div>

      <v-container class="d-flex flex-wrap justify-center ga-6 py-8">
        <DisplayProduct v-for="product in prodStore.products" :key="product.id" :product="product">
          <template #manageprod>
            <v-btn color="brown-darken-2" variant="tonal" v-on:click="edit(product)"
              ><v-icon class="mr-2 text-brown">mdi-pencil</v-icon> EDIT
            </v-btn>
            <v-btn color="red" variant="tonal" v-on:click="prodStore.deleteproduct(product)"
              ><v-icon class="mr-2">mdi-delete</v-icon>DELETE
            </v-btn>
          </template>
        </DisplayProduct>
      </v-container>
    </v-container>

    <v-dialog persistent v-model="dialog" width="400">
      <v-card>
        <v-card-title> {{ isEdit ? 'Edit Product' : 'Add Product' }} </v-card-title>
        <v-card-text>
          <v-form ref="form" v-on:submit.prevent="submit">
            <v-text-field v-model="data.name" label="Name" :rules="nameRule" />
            <v-text-field v-model="data.price" label="Price" type="number" :rules="numberRule" />
            <v-text-field v-model="data.desc" label="Description" :rules="descRule" />
            <v-text-field v-model="data.stock" label="Stock" type="number" :rules="numberRule" />
            <v-card-actions>
              <v-btn v-on:click="cancel" color="red" variant="outlined"
                ><v-icon class="mr-2">mdi-cancel</v-icon> Cancel
              </v-btn>
              <v-btn type="submit" color="green" variant="outlined">
                <v-icon class="mr-2">mdi-check-circle</v-icon>{{ isEdit ? 'Update' : 'Save' }}
              </v-btn>
            </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-main>
</template>
