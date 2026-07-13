import axios from 'axios'
const api = axios.create({ baseURL: 'http://localhost:3000' })
api.interceptors.request.use((config) => {
  console.log('Sent request')
  console.log(config.url)
  console.log(config.method)
  return config
})

api.interceptors.response.use((response) => {
  console.log('received response')
  console.log(response.status)
  return response
})

export default api
