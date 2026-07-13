export default {
  install(app) {
    app.config.globalProperties.$currency = (amount) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
      }).format(Number(amount))
    }
  },
}
