import { createApp, onMounted } from 'vue'
import { createPinia } from 'pinia'
import './assets/main.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import App from './App.vue'
import router from './router'
import { cartstore } from '@/stores/cart'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import '@mdi/font/css/materialdesignicons.css'
import { createRulesPlugin } from 'vuetify/labs/rules'
import { loginStore } from './stores/login'
import currencyPlugin from '@/plugins/currency'
import toastmsgPlugin from '@/plugins/toastmessage'

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'light',
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(currencyPlugin)
app.use(toastmsgPlugin)
app.use(router)
app.use(vuetify)
app.use(Toast)
app.use(
  createRulesPlugin(
    {
      /* options */
    },
    vuetify.locale,
  ),
)

app.mount('#app')
const cartStore = cartstore()
cartStore.$subscribe(async () => {
  await cartStore.saveCart()
  console.log('Subscribe triggered')
})

const login = loginStore()

await login.fetchUsers()
await login.checkLogin()
