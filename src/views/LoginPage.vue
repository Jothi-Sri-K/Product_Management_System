<script setup>
import { loginStore } from '@/stores/login'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
// import { useRules } from 'vuetify/labs/rules'
// const rules = useRules()
const toast = useToast()

const router = useRouter()
const login_store = loginStore()
const username = ref('')
const password = ref('')
const register = ref(false)

const loginform = ref()
const regform = ref()

onMounted(async () => {
  await login_store.fetchUsers()
})

async function loginsubmit() {
  const { valid } = await loginform.value.validate()
  if (!valid) {
    return
  }
  const success = await login_store.login(username.value, password.value)
  if (success) {
    toast.success('login success', { timeout: 1000 })
    router.push('/')
  } else {
    toast.error('Invalid credentials', { timeout: 1000 })
  }
}

async function registersubmit() {
  const { valid } = await regform.value.validate()
  if (!valid) {
    return
  }
  const success = await login_store.adduser(username.value, password.value)
  if (success) {
    toast.success('registration success', { timeout: 1000 })
    username.value = ''
    password.value = ''
    register.value = false
  } else {
    toast.error('Username already exist !', { timeout: 1000 })
  }
}

const requiredRule = [(value) => !!value || 'This field is required']
const unameRule = [
  (value) => !!value || 'This field is required',
  (value) => value.length >= 3 || 'Min length for username is 3',
]
const passwordRule = [
  (value) => !!value || 'This field is required',
  (value) => value.length >= 6 || 'Min length for password is 6',
  (value) => /^[a-zA-Z0-9]+$/.test(value) || 'Password can only be alphanumeric',
]
</script>

<template>
  <div v-if="!register">
    <h1 style="margin-top: 30px"><center>Login to Continue</center></h1>
    <div class="container">
      <v-form ref="loginform" validate-on="input" @submit.prevent="loginsubmit">
        <v-text-field v-model="username" label="Username" :rules="unameRule" />
        <v-text-field
          v-model="password"
          label="Password"
          :rules="requiredRule"
          autocomplete="off"
        />
        <v-btn type="submit" color="brown"> Login </v-btn>
      </v-form>
      <p>
        Register a new acc !
        <a href="#" @click.prevent="register = true">Register</a>
      </p>
    </div>
  </div>

  <div v-else>
    <div class="container">
      <v-form ref="regform" validate-on="input" @submit.prevent="registersubmit()">
        <h2 style="margin-bottom: 10px">Register</h2>
        <v-text-field v-model="username" label="Username" :rules="unameRule"></v-text-field>
        <v-text-field
          v-model="password"
          label="Password"
          :rules="passwordRule"
          autocomplete="off"
        ></v-text-field>
        <v-btn type="submit" color="brown">Register</v-btn>
      </v-form>
    </div>
  </div>
</template>

<style scoped>
.container {
  width: 400px;
  margin: 60px auto;
}

label {
  display: block;
  margin-top: 10px;
}

.v-btn {
  width: 100%;
}

input {
  width: 100%;
  padding: 5px;
  margin-top: 5px;
  margin-bottom: 10px;
  box-sizing: border-box;
}

h2 {
  text-align: center;
}

p {
  text-align: center;
  margin-top: 10px;
}

@media (max-width: 720px) {
  .container {
    width: 80%;
  }
}

@media (max-width: 480px) {
  .container {
    margin: 20px auto;
  }
}
</style>
