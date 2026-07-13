import { defineStore } from 'pinia'
import axios from 'axios'
import { cartstore } from '@/stores/cart'
import api from '@/services/api'
const url = 'http://localhost:3000/users'
export const loginStore = defineStore('login', {
  state: () => ({
    users: [],
    currentUser: null,
    loggedin: false,
  }),
  actions: {
    async fetchUsers() {
      const response = await api.get(url)
      this.users = response.data
    },

    async login(username, password) {
      const cartStore = cartstore()
      for (const user of this.users) {
        if (user.username === username && user.password === password) {
          this.currentUser = user
          this.loggedin = true

          localStorage.setItem('currentUser', JSON.stringify(user))
          cartStore.resetCart()
          console.log(this.currentUser)
          await cartStore.fetchCart()
          return true
        }
      }
      return false
    },

    async checkLogin() {
      const storedUser = localStorage.getItem('currentUser')
      if (!storedUser) {
        return
      }
      this.currentUser = JSON.parse(storedUser)
      this.loggedin = true
      const cartStore = cartstore()
      cartStore.resetCart()
      await cartStore.fetchCart()
    },

    async logout() {
      const cartStore = cartstore()
      cartStore.resetCart()
      this.currentUser = null
      this.loggedin = false
      localStorage.removeItem('currentUser')
    },

    async adduser(username, password) {
      const userexist = this.users.find((user) => user.username === username)
      if (userexist) {
        return false
      }

      await api.post(url, {
        username,
        password,
        role: 'customer',
      })

      await this.fetchUsers()

      return true
    },
  },
})
