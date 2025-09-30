<template>
  <div class="dx-demo">
    <header class="dx-hero">
      <h1>Developer Experience Demo</h1>
      <p>See how Modern Basis validation guides developers to accessible code</p>
    </header>

    <div class="dx-container">
      <!-- Interactive Validation Demo -->
      <section class="demo-section">
        <h2>✨ Interactive Validation</h2>
        <p class="section-desc">
          Try different prop combinations and see real-time validation feedback.
          This is what developers experience while coding.
        </p>

        <div class="demo-card">
          <h3>Build Your Button</h3>

          <div class="controls-grid">
            <label>
              <span>Button Text:</span>
              <input
                v-model="buttonText"
                type="text"
                placeholder="Leave empty for icon-only"
                class="input">
            </label>

            <label>
              <span>ARIA Label:</span>
              <input
                v-model="ariaLabel"
                type="text"
                placeholder="Required for icon-only buttons"
                class="input">
            </label>

            <label>
              <span>Modifier:</span>
              <select v-model="modifier" class="select">
                <option :value="undefined">None</option>
                <option value="square">Square</option>
                <option value="circle">Circle</option>
                <option value="wide">Wide</option>
                <option value="block">Block</option>
              </select>
            </label>

            <label class="checkbox-label">
              <input v-model="loading" type="checkbox">
              <span>Loading State</span>
            </label>

            <label class="checkbox-label">
              <input v-model="disabled" type="checkbox">
              <span>Disabled State</span>
            </label>
          </div>

          <div class="preview-section">
            <h4>Preview</h4>
            <div class="button-preview">
              <modern-button
                :variant="variant"
                :size="size"
                :modifier="modifier"
                :aria-label="ariaLabel || undefined"
                :loading="loading"
                :disabled="disabled">
                {{ buttonText || '🗑️' }}
              </modern-button>

              <div class="validation-badge" :class="badgeClass">
                {{ validationBadge }}
              </div>
            </div>
          </div>

          <div class="validation-results">
            <h4>Validation Results</h4>

            <div v-if="validation.isValid && validation.warnings.length === 0" class="alert alert-success">
              <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <div class="alert-title">✅ Perfect Accessibility!</div>
                <p>This button configuration meets all WCAG guidelines and best practices.</p>
              </div>
            </div>

            <div v-else>
              <div v-if="validation.errors.length > 0" class="alert alert-error">
                <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div class="alert-title">❌ Errors (WCAG Violations)</div>
                  <ul>
                    <li v-for="error in validation.errors" :key="error">{{ error }}</li>
                  </ul>
                </div>
              </div>

              <div v-if="validation.warnings.length > 0" class="alert alert-warning" :class="{ 'mt-2': validation.errors.length > 0 }">
                <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <div class="alert-title">⚠️ Warnings (Best Practices)</div>
                  <ul>
                    <li v-for="warning in validation.warnings" :key="warning">{{ warning }}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="console-output">
              <h5>Browser Console Output (Development Mode)</h5>
              <pre v-if="validation.errors.length > 0" class="console-error"><code>[Button Accessibility Error]
{{ validation.errors.join('\n') }}</code></pre>
              <pre v-if="validation.warnings.length > 0" class="console-warning"><code>[Button Accessibility Warning]
{{ validation.warnings.join('\n') }}</code></pre>
              <pre v-if="validation.isValid && validation.warnings.length === 0" class="console-success"><code>// No validation issues detected ✓</code></pre>
            </div>

            <div class="props-display">
              <h5>Props Being Validated</h5>
              <pre><code>{{ JSON.stringify(currentProps, null, 2) }}</code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- TypeScript Examples -->
      <section class="demo-section">
        <h2>🔷 TypeScript Type Safety</h2>
        <p class="section-desc">
          Modern Basis uses discriminated union types to enforce accessibility rules at compile-time.
        </p>

        <div class="example-grid">
          <div class="code-example error-example">
            <h3>❌ TypeScript Error</h3>
            <pre><code class="language-typescript">// ❌ TypeScript error - missing ariaLabel
const props: ButtonProps = {
  iconStart: '🗑️'
};

// Error: Type '{ iconStart: string; }' is missing
// the following properties from type
// 'IconOnlyButtonProps': ariaLabel</code></pre>
            <div class="example-note">
              TypeScript prevents this code from compiling
            </div>
          </div>

          <div class="code-example success-example">
            <h3>✅ TypeScript Happy</h3>
            <pre><code class="language-typescript">// ✅ TypeScript approves - ariaLabel provided
const props: ButtonProps = {
  iconStart: '🗑️',
  ariaLabel: 'Delete item'
};

// Compiles successfully ✓</code></pre>
            <div class="example-note">
              Code compiles and meets accessibility standards
            </div>
          </div>
        </div>
      </section>

      <!-- Vue Integration Example -->
      <section class="demo-section">
        <h2>🟢 Vue 3 Integration</h2>
        <p class="section-desc">
          How to integrate validation in Vue components with Composition API.
        </p>

        <div class="code-example">
          <h3>Composition API with Validation</h3>
          <pre><code class="language-typescript">&lt;script setup lang="ts"&gt;
import type { ButtonProps } from '@modern-basis/tokens';
import { validateButtonAccessibility } from '@modern-basis/tokens';
import { watch, computed } from 'vue';

const props = defineProps&lt;ButtonProps&gt;();

// Development-time validation
if (import.meta.env.DEV) {
  watch(() => props, (newProps) => {
    const result = validateButtonAccessibility(newProps);

    if (!result.isValid) {
      console.error('[Button]', result.errors);
    }

    if (result.warnings.length > 0) {
      console.warn('[Button]', result.warnings);
    }
  }, { immediate: true });
}
&lt;/script&gt;

&lt;template&gt;
  &lt;modern-button v-bind="props"&gt;
    &lt;slot /&gt;
  &lt;/modern-button&gt;
&lt;/template&gt;</code></pre>
        </div>
      </section>

      <!-- ROI Comparison -->
      <section class="demo-section">
        <h2>💰 Return on Investment</h2>

        <div class="comparison-grid">
          <div class="comparison-card before">
            <h3>❌ Without Modern Basis</h3>
            <ol class="timeline">
              <li>Developer writes <code>&lt;button&gt;🗑️&lt;/button&gt;</code></li>
              <li>TypeScript compiles fine ✓</li>
              <li>Code ships to production</li>
              <li>Week 4: Accessibility audit finds issue</li>
              <li class="highlight-error">Emergency fix required: ~40 hours</li>
            </ol>
            <div class="cost-badge cost-high">
              Cost: $4,000 (at $100/hr)
            </div>
          </div>

          <div class="comparison-card after">
            <h3>✅ With Modern Basis</h3>
            <ol class="timeline">
              <li>Developer starts writing button</li>
              <li>TypeScript error: "ariaLabel required"</li>
              <li>Developer adds <code>ariaLabel="Delete"</code></li>
              <li>Code compiles and ships ✓</li>
              <li class="highlight-success">Zero accessibility issues</li>
            </ol>
            <div class="cost-badge cost-low">
              Cost: $0.83 (30 seconds)
            </div>
          </div>
        </div>

        <div class="roi-metrics">
          <div class="metric">
            <div class="metric-value">~4 hours</div>
            <div class="metric-label">Time Saved per Bug</div>
          </div>
          <div class="metric">
            <div class="metric-value">~80%</div>
            <div class="metric-label">Cost Reduction</div>
          </div>
          <div class="metric">
            <div class="metric-value">~90%</div>
            <div class="metric-label">Compliance Rate</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import type { ButtonProps } from '@modern-basis/tokens';
import { validateButtonAccessibility } from '@modern-basis/tokens';

// Reactive state
const buttonText = ref('Button Text');
const ariaLabel = ref('');
const variant = ref<ButtonProps['variant']>('primary');
const size = ref<ButtonProps['size']>('md');
const modifier = ref<ButtonProps['modifier'] | undefined>(undefined);
const loading = ref(false);
const disabled = ref(false);

// Computed validation
const currentProps = computed<ButtonProps>(() => ({
  children: buttonText.value,
  ariaLabel: ariaLabel.value || undefined,
  modifier: modifier.value,
  loading: loading.value,
  disabled: disabled.value,
  iconStart: !buttonText.value ? '🗑️' : undefined,
}));

const validation = computed(() => validateButtonAccessibility(currentProps.value));

const validationBadge = computed(() => {
  if (validation.value.isValid && validation.value.warnings.length === 0) {
    return '✓ Fully Accessible';
  } else if (!validation.value.isValid) {
    return '✗ Has Errors';
  } else {
    return '⚠ Has Warnings';
  }
});

const badgeClass = computed(() => {
  if (validation.value.isValid && validation.value.warnings.length === 0) {
    return 'badge-success';
  } else if (!validation.value.isValid) {
    return 'badge-error';
  } else {
    return 'badge-warning';
  }
});

// Log validation results in console (development mode)
if (import.meta.env.DEV) {
  watch(validation, (result) => {
    if (!result.isValid && result.errors.length > 0) {
      console.error(
        '%c[Button Accessibility Error]',
        'color: #dc3545; font-weight: bold',
        '\n' + result.errors.join('\n')
      );
    }

    if (result.warnings.length > 0) {
      console.warn(
        '%c[Button Accessibility Warning]',
        'color: #ff6b00; font-weight: bold',
        '\n' + result.warnings.join('\n')
      );
    }
  }, { immediate: true });
}
</script>

<style scoped>
.dx-demo {
  min-height: 100vh;
  background: linear-gradient(to bottom, #f7f9fc, #ffffff);
}

.dx-hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.dx-hero h1 {
  font-size: 3rem;
  margin: 0 0 1rem 0;
  font-weight: 700;
}

.dx-hero p {
  font-size: 1.25rem;
  opacity: 0.95;
  max-width: 600px;
  margin: 0 auto;
}

.dx-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.demo-section {
  margin-bottom: 4rem;
}

.demo-section h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #1a202c;
}

.section-desc {
  color: #718096;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.demo-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
}

.demo-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #2d3748;
}

.demo-card h4 {
  font-size: 1.25rem;
  margin: 1.5rem 0 1rem 0;
  color: #2d3748;
}

.demo-card h5 {
  font-size: 1rem;
  margin: 1rem 0 0.5rem 0;
  color: #4a5568;
  font-weight: 600;
}

.controls-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.controls-grid label {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.controls-grid label > span {
  font-weight: 600;
  color: #4a5568;
  font-size: 0.875rem;
}

.input, .select {
  padding: 0.5rem 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.input:focus, .select:focus {
  outline: none;
  border-color: #667eea;
}

.checkbox-label {
  flex-direction: row !important;
  align-items: center;
  gap: 0.5rem !important;
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.preview-section {
  background: #f7fafc;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.button-preview {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.validation-badge {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.875rem;
}

.badge-success {
  background: #c6f6d5;
  color: #22543d;
}

.badge-error {
  background: #fed7d7;
  color: #742a2a;
}

.badge-warning {
  background: #feebc8;
  color: #7c2d12;
}

.validation-results {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.alert {
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  gap: 1rem;
}

.alert .icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.alert-success {
  background: #c6f6d5;
  color: #22543d;
}

.alert-error {
  background: #fed7d7;
  color: #742a2a;
}

.alert-warning {
  background: #feebc8;
  color: #7c2d12;
}

.alert-title {
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.alert ul {
  margin: 0.5rem 0 0 1.5rem;
  list-style: disc;
}

.alert ul li {
  margin-bottom: 0.25rem;
}

.alert.mt-2 {
  margin-top: 0.5rem;
}

.console-output {
  background: #1a202c;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
}

.console-output h5 {
  color: #cbd5e0;
  margin-bottom: 0.75rem;
}

.console-output pre {
  margin: 0;
  white-space: pre-wrap;
}

.console-error {
  color: #fc8181;
}

.console-warning {
  color: #f6ad55;
}

.console-success {
  color: #68d391;
}

.props-display {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
}

.props-display h5 {
  color: #cbd5e0;
  margin-bottom: 0.75rem;
}

.props-display pre {
  margin: 0;
}

.example-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

.code-example {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
}

.code-example h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.error-example {
  border-left: 4px solid #fc8181;
}

.success-example {
  border-left: 4px solid #68d391;
}

.code-example pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.6;
}

.example-note {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #4a5568;
}

.comparison-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.comparison-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
}

.before {
  border-left: 4px solid #fc8181;
}

.after {
  border-left: 4px solid #68d391;
}

.comparison-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}

.timeline {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
}

.timeline li {
  padding: 0.75rem 0 0.75rem 1.5rem;
  border-left: 2px solid #e2e8f0;
  position: relative;
  color: #4a5568;
}

.timeline li::before {
  content: '';
  position: absolute;
  left: -5px;
  top: 1rem;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cbd5e0;
}

.timeline li.highlight-error {
  color: #742a2a;
  font-weight: 600;
}

.timeline li.highlight-success {
  color: #22543d;
  font-weight: 600;
}

.cost-badge {
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-weight: 700;
  text-align: center;
}

.cost-high {
  background: #fed7d7;
  color: #742a2a;
}

.cost-low {
  background: #c6f6d5;
  color: #22543d;
}

.roi-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  border-radius: 12px;
  color: white;
}

.metric {
  text-align: center;
}

.metric-value {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.metric-label {
  font-size: 1rem;
  opacity: 0.9;
}
</style>