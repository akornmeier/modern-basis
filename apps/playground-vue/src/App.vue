<template>
  <div class="app">
    <!-- Hero Section -->
    <header class="hero">
      <h1>Modern Basis <small>Vue</small></h1>
      <p>Modern Basis components with Vue 3 Composition API and reactive integration</p>
      <div class="button-showcase">
        <modern-button 
          variant="primary" 
          size="lg"
          @click="onHeroClick('primary')">
          Get Started
        </modern-button>
        <modern-button 
          variant="secondary" 
          size="lg"
          @click="onHeroClick('secondary')">
          Learn More
        </modern-button>
      </div>
    </header>

    <main class="container">
      <!-- Vue Integration Features -->
      <section class="section">
        <h2>Vue 3 Integration</h2>
        <div class="demo-grid">
          <div class="demo-card">
            <h3>Reactive Props</h3>
            <p>Vue's reactive system with Modern Basis components</p>
            <div class="controls">
              <label>
                Variant: 
                <select v-model="selectedVariant">
                  <option v-for="variant in variants" :key="variant" :value="variant">
                    {{ variant }}
                  </option>
                </select>
              </label>
              <label>
                Size:
                <select v-model="selectedSize">
                  <option v-for="size in sizes" :key="size" :value="size">
                    {{ size }}
                  </option>
                </select>
              </label>
            </div>
            <modern-button 
              :variant="selectedVariant"
              :size="selectedSize"
              :disabled="isDisabled"
              :loading="isLoading"
              @click="onDemoClick">
              {{ buttonText }}
            </modern-button>
            <div class="code-sample">
&lt;modern-button 
  :variant="selectedVariant"
  :size="selectedSize"
  :disabled="isDisabled"
  :loading="isLoading"
  @click="onDemoClick"&gt;
  {{ buttonText }}
&lt;/modern-button&gt;
            </div>
          </div>

          <div class="demo-card">
            <h3>Reactivity Controls</h3>
            <p>Control component state with Vue reactivity</p>
            <div class="controls">
              <label>
                <input type="checkbox" v-model="isDisabled"> Disabled
              </label>
              <label>
                <input type="checkbox" v-model="isLoading"> Loading
              </label>
            </div>
            <modern-button 
              variant="accent"
              :disabled="isDisabled"
              :loading="isLoading"
              @click="toggleStates">
              Reactive Demo
            </modern-button>
            <div class="code-sample">
// Composition API
const isDisabled = ref({{ isDisabled }})
const isLoading = ref({{ isLoading }})

const toggleStates = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    isDisabled.value = !isDisabled.value
  }, 2000)
}
            </div>
          </div>
        </div>
      </section>

      <!-- Composition API Demo -->
      <section class="section">
        <h2>Composition API Integration</h2>
        <div class="demo-grid">
          <div class="demo-card">
            <h3>Custom Composable</h3>
            <p>Using Modern Basis with Vue composables</p>
            <modern-button 
              :variant="buttonState.variant"
              :loading="buttonState.loading"
              :disabled="buttonState.disabled"
              @click="handleAsyncAction">
              {{ buttonState.text }}
            </modern-button>
            <div class="stats">
              <div class="stat-item">
                <strong>Clicks:</strong> {{ asyncState.clickCount }}
              </div>
              <div class="stat-item">
                <strong>Success:</strong> {{ asyncState.successCount }}
              </div>
              <div class="stat-item">
                <strong>Errors:</strong> {{ asyncState.errorCount }}
              </div>
            </div>
            <div class="code-sample">
// useAsyncButton composable
const { buttonState, asyncState, handleAsyncAction } = useAsyncButton()

// Reactive state management
const buttonState = reactive({
  variant: 'primary',
  loading: false,
  disabled: false,
  text: 'Async Action'
})
            </div>
          </div>

          <div class="demo-card">
            <h3>Computed Properties</h3>
            <p>Computed styling and dynamic behavior</p>
            <modern-button 
              :variant="computedVariant"
              :size="computedSize"
              @click="incrementCounter">
              Counter: {{ counter }}
            </modern-button>
            <div class="computed-info">
              <p><strong>Variant Logic:</strong> {{ variantReason }}</p>
              <p><strong>Size Logic:</strong> {{ sizeReason }}</p>
            </div>
            <div class="code-sample">
const computedVariant = computed(() => {
  if (counter.value > 20) return 'accent'
  if (counter.value > 10) return 'secondary'
  return 'primary'
})

const computedSize = computed(() => {
  return counter.value > 15 ? 'lg' : 'md'
})
            </div>
          </div>
        </div>
      </section>

      <!-- Form Integration -->
      <section class="section">
        <h2>Vue Forms Integration</h2>
        <div class="demo-card">
          <h3>Reactive Form</h3>
          <form @submit.prevent="onSubmit" class="form-demo">
            <div class="form-group">
              <label for="name">Name:</label>
              <input 
                id="name"
                v-model="form.name"
                type="text" 
                required
                :class="{ error: !form.name && formSubmitted }"
                class="form-input">
              <div v-if="!form.name && formSubmitted" class="error-message">
                Name is required
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email:</label>
              <input 
                id="email"
                v-model="form.email"
                type="email" 
                required
                :class="{ error: !isEmailValid && formSubmitted }"
                class="form-input">
              <div v-if="!isEmailValid && formSubmitted" class="error-message">
                Valid email is required
              </div>
            </div>

            <div class="form-group">
              <label for="message">Message:</label>
              <textarea 
                id="message"
                v-model="form.message"
                rows="4"
                class="form-input"
                placeholder="Optional message...">
              </textarea>
            </div>

            <div class="form-actions">
              <modern-button 
                type="reset"
                variant="ghost"
                @click="resetForm">
                Reset
              </modern-button>
              <modern-button 
                type="submit"
                variant="primary"
                :disabled="!isFormValid"
                :loading="isSubmitting">
                {{ isSubmitting ? 'Submitting...' : 'Submit' }}
              </modern-button>
            </div>
          </form>

          <div v-if="submitMessage" class="success-message">
            {{ submitMessage }}
          </div>

          <div class="code-sample">
// Reactive form state
const form = reactive({
  name: '',
  email: '',
  message: ''
})

// Computed validation
const isFormValid = computed(() => {
  return form.name.trim() && isEmailValid.value
})

const isEmailValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(form.email)
})
          </div>
        </div>
      </section>

      <!-- Performance & Scale -->
      <section class="section">
        <h2>Performance & Reactivity</h2>
        <div class="demo-grid">
          <div class="demo-card">
            <h3>Reactive List</h3>
            <p>{{ dynamicButtons.length }} reactive buttons</p>
            <div class="performance-controls">
              <modern-button 
                variant="primary"
                @click="addButtons(10)">
                Add 10 Buttons
              </modern-button>
              <modern-button 
                variant="secondary"
                @click="removeButtons(10)">
                Remove 10
              </modern-button>
              <modern-button 
                variant="ghost"
                @click="clearButtons">
                Clear All
              </modern-button>
            </div>
            <div v-if="dynamicButtons.length > 0" class="performance-demo">
              <modern-button
                v-for="(btn, index) in dynamicButtons"
                :key="btn.id"
                :variant="btn.variant"
                :size="btn.size"
                @click="onPerformanceButtonClick(index)">
                {{ btn.text }}
              </modern-button>
            </div>
            <div v-if="renderTime" class="performance-info">
              Last render time: {{ renderTime }}ms
            </div>
          </div>

          <div class="demo-card">
            <h3>Watchers & Effects</h3>
            <p>Vue watchers with Modern Basis components</p>
            <div class="watcher-demo">
              <modern-button 
                :variant="watchedVariant"
                @click="cycleVariant">
                {{ watchedVariant }} ({{ variantChangeCount }})
              </modern-button>
              <div class="watcher-info">
                <p><strong>Watch History:</strong></p>
                <ul class="watch-list">
                  <li v-for="change in watchHistory" :key="change.id">
                    {{ change.from }} → {{ change.to }} at {{ formatTime(change.timestamp) }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Event Handling -->
      <section class="section">
        <h2>Vue Event Handling</h2>
        <div class="demo-grid">
          <div class="demo-card">
            <h3>Native Events</h3>
            <p>Vue event handling with Modern Basis components</p>
            <div class="button-showcase">
              <modern-button 
                variant="primary"
                @click="onEventDemo('click', $event)"
                @focus="onEventDemo('focus', $event)"
                @blur="onEventDemo('blur', $event)">
                Event Demo
              </modern-button>
            </div>
            <div v-if="lastEvent" class="event-info">
              <strong>Last Event:</strong>
              <ul>
                <li>Type: {{ lastEvent.type }}</li>
                <li>Timestamp: {{ formatTime(lastEvent.timestamp) }}</li>
                <li>Target: {{ lastEvent.target }}</li>
              </ul>
            </div>
          </div>

          <div class="demo-card">
            <h3>Custom Events</h3>
            <p>Component custom events and modifiers</p>
            <modern-button 
              variant="accent"
              @click.once="onOnceClick"
              @click.stop="onStopClick">
              Click Events
            </modern-button>
            <div class="custom-events-info">
              <p><strong>Once clicked:</strong> {{ onceClicked }}</p>
              <p><strong>Stop propagation:</strong> Event bubbling prevented</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <p>Modern Basis Vue Playground - Showcasing Vue 3 Integration</p>
      <div class="button-showcase">
        <modern-button 
          variant="link"
          @click="openLink('https://github.com/modern-basis/components')">
          GitHub
        </modern-button>
        <modern-button 
          variant="link"
          @click="openLink('http://localhost:6007')">
          Storybook
        </modern-button>
        <modern-button 
          variant="link"
          @click="openLink('http://localhost:3000')">
          Vanilla Demo
        </modern-button>
        <modern-button 
          variant="link"
          @click="openLink('http://localhost:3001')">
          Angular Demo
        </modern-button>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, nextTick } from 'vue'
// Using web components directly in Vue
import type { ButtonVariant, ButtonSize } from '@modern-basis/components'
import { useAsyncButton } from './composables/useAsyncButton'

// Component state
const selectedVariant = ref<ButtonVariant>('primary')
const selectedSize = ref<ButtonSize>('md')
const buttonText = ref('Demo Button')
const isDisabled = ref(false)
const isLoading = ref(false)
const counter = ref(0)

// Available options
const variants: ButtonVariant[] = ['primary', 'secondary', 'accent', 'neutral', 'ghost', 'link']
const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

// Form state
const form = reactive({
  name: '',
  email: '',
  message: ''
})
const formSubmitted = ref(false)
const isSubmitting = ref(false)
const submitMessage = ref('')

// Performance demo
const dynamicButtons = ref<Array<{id: number, variant: ButtonVariant, size: ButtonSize, text: string}>>([])
const renderTime = ref(0)
let buttonIdCounter = 0

// Watchers demo
const watchedVariant = ref<ButtonVariant>('primary')
const variantChangeCount = ref(0)
const watchHistory = ref<Array<{id: number, from: string, to: string, timestamp: Date}>>([])

// Events demo
const lastEvent = ref<any>(null)
const onceClicked = ref(false)

// Async button composable
const { buttonState, asyncState, handleAsyncAction } = useAsyncButton()

// Computed properties
const computedVariant = computed(() => {
  if (counter.value > 20) return 'accent'
  if (counter.value > 10) return 'secondary'
  return 'primary'
})

const computedSize = computed(() => {
  return counter.value > 15 ? 'lg' : 'md'
})

const variantReason = computed(() => {
  if (counter.value > 20) return 'Over 20 clicks → accent'
  if (counter.value > 10) return 'Over 10 clicks → secondary'
  return 'Under 10 clicks → primary'
})

const sizeReason = computed(() => {
  return counter.value > 15 ? 'Over 15 clicks → large' : 'Under 15 clicks → medium'
})

const isEmailValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return form.email === '' || emailRegex.test(form.email)
})

const isFormValid = computed(() => {
  return form.name.trim() && form.email.trim() && isEmailValid.value
})

// Watchers
watch(watchedVariant, (newVal, oldVal) => {
  if (oldVal) {
    variantChangeCount.value++
    watchHistory.value.unshift({
      id: Date.now(),
      from: oldVal,
      to: newVal,
      timestamp: new Date()
    })
    
    // Keep only last 5 changes
    if (watchHistory.value.length > 5) {
      watchHistory.value = watchHistory.value.slice(0, 5)
    }
  }
})

// Methods
const onHeroClick = (variant: string) => {
  console.log(`Hero button clicked: ${variant}`)
}

const onDemoClick = () => {
  isLoading.value = true
  buttonText.value = 'Loading...'
  
  setTimeout(() => {
    isLoading.value = false
    buttonText.value = 'Success!'
    
    setTimeout(() => {
      buttonText.value = 'Demo Button'
    }, 2000)
  }, 2000)
}

const toggleStates = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    isDisabled.value = !isDisabled.value
  }, 2000)
}

const incrementCounter = () => {
  counter.value++
}

const onSubmit = async () => {
  formSubmitted.value = true
  
  if (!isFormValid.value) {
    return
  }
  
  isSubmitting.value = true
  submitMessage.value = ''
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    submitMessage.value = `Form submitted successfully! Name: ${form.name}, Email: ${form.email}`
    
    setTimeout(() => {
      submitMessage.value = ''
      resetForm()
    }, 5000)
  } catch (error) {
    submitMessage.value = 'Submission failed. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.message = ''
  formSubmitted.value = false
  submitMessage.value = ''
}

const addButtons = async (count: number) => {
  const startTime = performance.now()
  
  for (let i = 0; i < count; i++) {
    dynamicButtons.value.push({
      id: ++buttonIdCounter,
      variant: variants[Math.floor(Math.random() * variants.length)],
      size: sizes[Math.floor(Math.random() * sizes.length)],
      text: `Button ${buttonIdCounter}`
    })
  }
  
  await nextTick()
  renderTime.value = Math.round(performance.now() - startTime)
}

const removeButtons = async (count: number) => {
  const startTime = performance.now()
  dynamicButtons.value.splice(-count, count)
  
  await nextTick()
  renderTime.value = Math.round(performance.now() - startTime)
}

const clearButtons = async () => {
  const startTime = performance.now()
  dynamicButtons.value = []
  
  await nextTick()
  renderTime.value = Math.round(performance.now() - startTime)
}

const onPerformanceButtonClick = (index: number) => {
  console.log(`Performance button ${index + 1} clicked`)
}

const cycleVariant = () => {
  const currentIndex = variants.indexOf(watchedVariant.value)
  const nextIndex = (currentIndex + 1) % variants.length
  watchedVariant.value = variants[nextIndex]
}

const onEventDemo = (type: string, event: Event) => {
  lastEvent.value = {
    type,
    timestamp: new Date(),
    target: (event.target as HTMLElement)?.tagName || 'unknown'
  }
}

const onOnceClick = () => {
  onceClicked.value = true
}

const onStopClick = () => {
  console.log('Click event stopped')
}

const formatTime = (date: Date) => {
  return date.toLocaleTimeString()
}

const openLink = (url: string) => {
  window.open(url, '_blank')
}
</script>

<style scoped>
.app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
}

.hero {
  text-align: center;
  padding: 4rem 2rem;
  border-bottom: 1px solid var(--neutral-200, #e5e7eb);
  margin-bottom: 3rem;
  background: linear-gradient(135deg, var(--base-100, #ffffff), var(--base-50, #f9fafb));
}

.hero h1 {
  font-size: 3rem;
  margin: 0 0 1rem 0;
  color: var(--primary, #3b82f6);
}

.hero h1 small {
  font-size: 1.5rem;
  color: var(--accent, #10b981);
  font-weight: normal;
}

.hero p {
  font-size: 1.25rem;
  color: var(--base-content-secondary, #6b7280);
  margin: 0 0 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section {
  margin-bottom: 4rem;
}

.section h2 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: var(--primary, #3b82f6);
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.demo-card {
  padding: 2rem;
  border: 1px solid var(--neutral-200, #e5e7eb);
  border-radius: var(--radius-lg, 0.5rem);
  background: var(--base-100, #ffffff);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.demo-card h3 {
  margin-top: 0;
  color: var(--neutral, #6b7280);
}

.controls {
  padding: 1rem;
  background: var(--base-50, #f9fafb);
  border-radius: var(--radius-md, 0.375rem);
  margin: 1rem 0;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.controls select, .controls input[type="checkbox"] {
  padding: 0.25rem;
  border: 1px solid var(--neutral-300, #d1d5db);
  border-radius: var(--radius-sm, 0.25rem);
}

.button-showcase {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin: 1rem 0;
  justify-content: center;
}

.code-sample {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: var(--radius-md, 0.375rem);
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
  margin: 1rem 0;
  overflow-x: auto;
  white-space: pre-wrap;
  border: 1px solid var(--neutral-200, #e5e7eb);
}

.stats {
  display: flex;
  gap: 1rem;
  margin: 1rem 0;
  flex-wrap: wrap;
}

.stat-item {
  padding: 0.5rem 1rem;
  background: var(--primary-100, #dbeafe);
  border-radius: var(--radius-md, 0.375rem);
  font-size: 0.875rem;
}

.computed-info {
  margin: 1rem 0;
  padding: 1rem;
  background: var(--accent-50, #ecfdf5);
  border-radius: var(--radius-md, 0.375rem);
}

.form-demo {
  max-width: 500px;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--base-content, #1f2937);
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--neutral-300, #d1d5db);
  border-radius: var(--radius-md, 0.375rem);
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary, #3b82f6);
  box-shadow: 0 0 0 3px var(--primary-100, #dbeafe);
}

.form-input.error {
  border-color: var(--error, #ef4444);
}

.error-message {
  color: var(--error, #ef4444);
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.success-message {
  margin-top: 1rem;
  padding: 1rem;
  background: var(--success, #10b981);
  color: white;
  border-radius: var(--radius-md, 0.375rem);
}

.performance-controls {
  margin: 1rem 0;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.performance-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
  max-height: 300px;
  overflow-y: auto;
  padding: 1rem;
  border: 1px solid var(--neutral-200, #e5e7eb);
  border-radius: var(--radius-md, 0.375rem);
}

.performance-info {
  margin-top: 1rem;
  font-size: 0.875rem;
  color: var(--base-content-secondary, #6b7280);
}

.watcher-demo {
  text-align: center;
}

.watcher-info {
  margin-top: 1rem;
  text-align: left;
}

.watch-list {
  font-size: 0.75rem;
  color: var(--base-content-secondary, #6b7280);
  margin: 0.5rem 0;
  padding-left: 1rem;
  max-height: 120px;
  overflow-y: auto;
}

.event-info, .custom-events-info {
  margin-top: 1rem;
  padding: 1rem;
  background: var(--base-50, #f9fafb);
  border-radius: var(--radius-md, 0.375rem);
  font-size: 0.875rem;
}

.event-info ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
}

.footer {
  text-align: center;
  padding: 3rem 2rem;
  border-top: 1px solid var(--neutral-200, #e5e7eb);
  margin-top: 4rem;
  color: var(--base-content-secondary, #6b7280);
  background: var(--base-50, #f9fafb);
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }
  
  .demo-grid {
    grid-template-columns: 1fr;
  }
  
  .controls {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>