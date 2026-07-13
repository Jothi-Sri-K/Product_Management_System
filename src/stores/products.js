import { defineStore } from 'pinia'
import axios from 'axios'
import { useToast } from 'vue-toastification'
import api from '@/services/api'
const url = 'http://localhost:3000/products'

const toast = useToast()
export const productStore = defineStore('products', {
  state: () => ({
    products: [],
  }),
  actions: {
    async fetchProducts() {
      const response = await api.get(url)
      this.products = response.data
    },

    async update(updated_product) {
      this.fetchProducts()
      const prod = this.products.find((product) => product.id === updated_product.id)
      if (prod) {
        const response = await api.put(`${url}/${prod.id}`, updated_product)
        toast.success('Update successful !', { timeout: 1000 })
      }
      await this.fetchProducts()
    },

    async deleteproduct(product) {
      await api.delete(`${url}/${product.id}`)
      await this.fetchProducts()
      toast.success('Product deleted ! ', { timeout: 1000 })
    },

    async add(product) {
      const response = await api.post(url, product)
      toast.success('product added !', { timeout: 1000 })
      await this.fetchProducts()
    },
  },
})
