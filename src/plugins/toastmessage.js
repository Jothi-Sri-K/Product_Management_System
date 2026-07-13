import { useToast } from 'vue-toastification'
export default {
  install(app) {
    const toast = useToast()
    app.config.globalProperties.$toastmsg = {
      success(message) {
        toast.success(message, { timeout: 1000 })
      },
      error(message) {
        toast.error(message, { timeout: 1000 })
      },
      warning(message) {
        toast.warning(message, { timeout: 1000 })
      },
      info(message) {
        toast.info(message, { timeout: 1000 })
      },
    }
  },
}
