import { defineStore } from 'pinia'
import { productStore } from './products'
import { loginStore } from './login'
import axios from 'axios'
import api from '@/services/api'
import { useToast } from 'vue-toastification'
const toast = useToast()
const url = 'http://localhost:3000/cart'
export const cartstore = defineStore('cart', {
  state: () => ({ cartitems: [], cartId: null, userId: null }),
  actions: {
    resetCart() {
      this.cartitems = []
      this.cartId = null
      this.userId = null
    },

    async fetchCart() {
      const login_store = loginStore()
      const activeUserId = login_store.currentUser?.id
      if (!activeUserId) {
        this.resetCart()
        return
      }

      this.userId = activeUserId
      this.cartId = null
      this.cartitems = []

      const response = await api.get(`${url}?userid=${activeUserId}`)
      if (response.data.length > 0) {
        const cart = response.data[0]
        this.userId = cart.userid
        this.cartId = cart.id
        this.cartitems = Array.isArray(cart.items) ? cart.items : []
      } else {
        const res = await api.post(url, {
          userid: this.userId,
          items: [],
        })
        this.cartId = res.data.id
        this.cartitems = []
      }
    },

    async saveCart() {
      if (!this.cartId || !this.userId) {
        return
      }
      console.log(this.cartId)
      console.log(this.userId)
      console.log(this.cartitems)
      await api.put(`${url}/${this.cartId}`, {
        id: this.cartId,
        userid: this.userId,
        items: this.cartitems,
      })
    },

    async addtocart(product) {
      const prodstore = productStore()
      const prod = prodstore.products.find((item) => item.id == product.id)
      const exist = this.cartitems.find((item) => item.id == product.id)
      if (exist) {
        exist.quantity++
        prod.stock--
        await api.put(`http://localhost:3000/products/${prod.id}`, prod)
        toast.success('Item added to cart !', { timeout: 1000 })
      } else {
        this.cartitems.push(Object.assign({}, product, { quantity: 1 }))
        prod.stock--
        await api.put(`http://localhost:3000/products/${prod.id}`, prod)
        toast.success('Item added to cart !', { timeout: 1000 })
      }
      // await this.saveCart()
      // await this.fetchCart()
    },

    async increaseQuantity(product) {
      const prodStore = productStore()
      const prod = prodStore.products.find((item) => item.id == product.id)
      const cartItem = this.cartitems.find((item) => item.id == product.id)
      if (prod.stock > 0) {
        cartItem.quantity++
        prod.stock--
        await api.put(`http://localhost:3000/products/${prod.id}`, prod)
        await this.saveCart()
      } else {
        toast.warning('Out of stock!', { timeout: 1000 })
      }
    },

    async descreaseQuantity(product) {
      const prodStore = productStore()
      const prod = prodStore.products.find((item) => item.id == product.id)
      const cartItem = this.cartitems.find((item) => item.id == product.id)
      if (cartItem.quantity > 1) {
        cartItem.quantity--
        prod.stock++
        await api.put(`http://localhost:3000/products/${prod.id}`, prod)
        await this.saveCart()
      } else {
        await this.deletefromcart(product)
      }
    },

    async deletefromcart(product) {
      console.log('Received product:', product)
      const prodStore = productStore()
      console.log('Products:', prodStore.products)
      const prod = prodStore.products.find((item) => item.id == product.id)
      console.log('Matched product:', prod)
      const index = this.cartitems.findIndex((item) => item.id == product.id)
      if (index !== -1) {
        prod.stock += this.cartitems[index].quantity
        await api.put(`http://localhost:3000/products/${prod.id}`, prod)
        this.cartitems.splice(index, 1)
      }
      // await this.saveCart()
      // await this.fetchCart()
    },
  },
  getters: {
    total: (state) => {
      return state.cartitems.reduce((sum, item) => {
        return sum + item.price * item.quantity
      }, 0)
    },
  },
})
