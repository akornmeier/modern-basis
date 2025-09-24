import { createApp } from 'vue'
import App from './App.vue'

// Import Modern Basis components and Vue integration
import '@modern-basis/components'
import '@modern-basis/tokens/css'
import ModernBasisPlugin from '@modern-basis/vue'

// Create and configure Vue app
const app = createApp(App)

// Install Modern Basis Vue plugin
app.use(ModernBasisPlugin)

// Mount the app
app.mount('#app')

console.log('🚀 Modern Basis Vue Playground loaded')