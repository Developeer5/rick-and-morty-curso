import { createApp } from 'vue'
import App from './App.vue'
import store from './store/index.js'  // 👈 IMPORTA EL STORE

import './style.css'

createApp(App)
  .use(store)                // 👈 REGISTRA VUEX
  .mount('#app')
