import { createRouter, createWebHistory } from 'vue-router'
import ProductsPage from '@/views/ProductsPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import ManageProducts from '@/views/ManageProducts.vue'
import CartPage from '@/views/CartPage.vue'
import { loginStore } from '@/stores/login'
import { useToast } from 'vue-toastification'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'products',
      component: ProductsPage,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/manageproducts',
      name: 'manageproducts',
      component: ManageProducts,
      beforeEnter: async () => {
        const toast = useToast()
        const login = loginStore()
        await login.checkLogin()
        if (login.loggedin === false) {
          toast.error('Login to continue', { timeout: 1000 })
          return '/login'
        }
        if (login.currentUser.role !== 'admin') {
          toast.warning('Only admins can access this page', { timeout: 1000 })
          return '/'
        }
      },
    },
    {
      path: '/cart',
      name: 'cart',
      component: CartPage,
      beforeEnter: async () => {
        const toast = useToast()
        const login = loginStore()
        await login.checkLogin()
        if (!login.loggedin) {
          toast.error('Login to continue !', { timeout: 1000 })
          return '/login'
        }
      },
    },
  ],
})

export default router
