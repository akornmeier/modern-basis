import { createApp } from 'vue'
import App from './App.vue'

// Import Modern Basis components (styles are embedded!)
import '@modern-basis/components'
import ModernBasisPlugin from '@modern-basis/vue'

// Create and configure Vue app
const app = createApp(App)

// Install Modern Basis Vue plugin
app.use(ModernBasisPlugin)

// Mount the app
app.mount('#app')

console.log('🚀 Modern Basis Vue Playground loaded')