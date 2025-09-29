import type { Meta, StoryObj } from '@storybook/web-components-vite';
// import { html } from 'lit'; // Not needed for string-based stories

// Import web components
import '@modern-basis/components';

const meta: Meta = {
  title: 'Framework Integration/Examples',
  parameters: {
    docs: {
      description: {
        component: `
# Framework Integration Examples

This page demonstrates how to integrate Modern Basis components across different frameworks.
Each framework has its own wrapper package that provides native integration while using
the same underlying web components for consistency.

## Available Packages

- **@modern-basis/components** - Core Lit web components
- **@modern-basis/angular** - Angular integration package
- **@modern-basis/vue** - Vue integration package
- **@modern-basis/tokens** - Design tokens

## Universal Compatibility

The core web components work in any framework or vanilla JavaScript environment.
Framework-specific packages provide enhanced developer experience with:

- TypeScript integration
- Framework-native event handling
- Proper prop binding
- Form integration
- Development tools support
        `
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const WebComponents: Story = {
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <h3>Vanilla Web Components</h3>
        <p>Direct usage of web components with standard HTML/JavaScript:</p>
        
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          <code style="display: block; white-space: pre-wrap; font-family: monospace;">${`<!-- HTML -->
<modern-button variant="primary" size="lg">
  Click me
</modern-button>

<script>
  // JavaScript
  const button = document.querySelector('modern-button');
  button.addEventListener('click', (e) => {
    console.log('Button clicked!', e.detail);
  });
  
  // Dynamic property updates
  button.disabled = true;
  button.loading = false;
</script>`}</code>
        </div>
        
        <div style="border: 1px dashed #ccc; padding: 1rem; border-radius: 8px;">
          <h4>Live Example:</h4>
          <div style="display: flex; gap: 1rem; align-items: center; margin: 1rem 0;">
            <modern-button variant="primary" size="lg" id="vanilla-example">
              Click me
            </modern-button>
            <button onclick="
              const btn = document.getElementById('vanilla-example');
              btn.loading = !btn.loading;
              setTimeout(() => btn.loading = false, 2000);
            ">Toggle Loading</button>
          </div>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Direct usage of web components without any framework wrappers.',
      },
    },
  },
};

export const AngularIntegration: Story = {
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <h3>Angular Integration</h3>
        <p>Using the <code>@modern-basis/angular</code> package:</p>
        
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          <code style="display: block; white-space: pre-wrap; font-family: monospace;">${`// 1. Install the package
npm install @modern-basis/angular

// 2. Import the module
import { ButtonModule } from '@modern-basis/angular';

@NgModule({
  imports: [ButtonModule],
  // ...
})
export class MyModule { }

// 3. Use in templates
@Component({
  template: \`
    <modern-button 
      variant="primary"
      [size]="buttonSize"
      [disabled]="isDisabled"
      [loading]="isLoading"
      (buttonClick)="handleClick($event)"
      (buttonFocus)="handleFocus($event)">
      {{ buttonText }}
    </modern-button>
  \`
})
export class MyComponent {
  buttonSize: ButtonSize = 'md';
  isDisabled = false;
  isLoading = false;
  buttonText = 'Angular Button';
  
  handleClick(event: Event) {
    console.log('Angular button clicked!', event);
  }
  
  handleFocus(event: Event) {
    console.log('Angular button focused!', event);
  }
}`}</code>
        </div>
        
        <div style="border: 1px dashed #ccc; padding: 1rem; border-radius: 8px;">
          <h4>Preview (simulated Angular behavior):</h4>
          <div style="display: flex; gap: 1rem; align-items: center; margin: 1rem 0;">
            <modern-button variant="primary" size="md">
              Angular Button
            </modern-button>
            <modern-button variant="secondary" disabled>
              Disabled via [disabled]="true"
            </modern-button>
            <modern-button variant="accent" loading>
              Loading via [loading]="true"
            </modern-button>
          </div>
          <p style="font-size: 0.875rem; color: #666;">
            Angular wrapper provides property binding, event outputs, and TypeScript integration
          </p>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Angular integration with proper property binding and event handling.',
      },
    },
  },
};

export const VueIntegration: Story = {
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <h3>Vue Integration</h3>
        <p>Using the <code>@modern-basis/vue</code> package:</p>
        
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          <code style="display: block; white-space: pre-wrap; font-family: monospace;">${`// 1. Install the package
npm install @modern-basis/vue

// 2. Import and register (Option A: Global)
import { createApp } from 'vue';
import ModernBasisPlugin from '@modern-basis/vue';

const app = createApp(App);
app.use(ModernBasisPlugin);

// 3. Use in templates
<template>
  <Button
    variant="primary"
    :size="buttonSize"
    :disabled="isDisabled" 
    :loading="isLoading"
    @click="handleClick"
    @focus="handleFocus">
    {{ buttonText }}
  </Button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ButtonSize } from '@modern-basis/components';

const buttonSize = ref<ButtonSize>('md');
const isDisabled = ref(false);
const isLoading = ref(false);
const buttonText = ref('Vue Button');

function handleClick(event: Event) {
  console.log('Vue button clicked!', event);
}

function handleFocus(event: Event) {
  console.log('Vue button focused!', event);
}
</script>

// Alternative: Direct component import
<script setup>
import Button from '@modern-basis/vue/components/Button.vue';
</script>`}</code>
        </div>
        
        <div style="border: 1px dashed #ccc; padding: 1rem; border-radius: 8px;">
          <h4>Preview (simulated Vue behavior):</h4>
          <div style="display: flex; gap: 1rem; align-items: center; margin: 1rem 0;">
            <modern-button variant="primary" size="md">
              Vue Button
            </modern-button>
            <modern-button variant="secondary" disabled>
              Disabled via :disabled="true"
            </modern-button>
            <modern-button variant="accent" loading>
              Loading via :loading="true"
            </modern-button>
          </div>
          <p style="font-size: 0.875rem; color: #666;">
            Vue wrapper provides reactive props, event emitters, and composition API support
          </p>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Vue integration with reactive props and composition API support.',
      },
    },
  },
};

export const ReactIntegration: Story = {
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <h3>React Integration</h3>
        <p>Direct usage of web components in React (future React wrapper planned):</p>
        
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          <code style="display: block; white-space: pre-wrap; font-family: monospace;">${`// 1. Install core components
npm install @modern-basis/components

// 2. Import and register web components
import '@modern-basis/components';

// 3. Use in JSX (with TypeScript declarations)
import React, { useRef, useEffect } from 'react';

interface ModernButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'neutral' | 'ghost' | 'link';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  onClick?: (event: CustomEvent) => void;
  children: React.ReactNode;
}

function ModernButton({ variant = 'primary', size = 'md', disabled, loading, onClick, children }: ModernButtonProps) {
  const ref = useRef<any>(null);
  
  useEffect(() => {
    const button = ref.current;
    if (button && onClick) {
      button.addEventListener('click', onClick);
      return () => button.removeEventListener('click', onClick);
    }
  }, [onClick]);
  
  return (
    <modern-button
      ref={ref}
      variant={variant}
      size={size}
      disabled={disabled}
      loading={loading}>
      {children}
    </modern-button>
  );
}

// Usage
function App() {
  return (
    <ModernButton 
      variant="primary" 
      onClick={(e) => console.log('Clicked!', e)}>
      React Button
    </ModernButton>
  );
}`}</code>
        </div>
        
        <div style="border: 1px dashed #ccc; padding: 1rem; border-radius: 8px;">
          <h4>Preview (direct web component usage):</h4>
          <div style="display: flex; gap: 1rem; align-items: center; margin: 1rem 0;">
            <modern-button variant="primary" size="md">
              React-style Button
            </modern-button>
            <modern-button variant="secondary" disabled>
              disabled={true}
            </modern-button>
            <modern-button variant="accent" loading>
              loading={true}
            </modern-button>
          </div>
          <p style="font-size: 0.875rem; color: #666;">
            React integration works directly with web components. A dedicated React wrapper is planned for v2.
          </p>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'React integration using web components directly. Dedicated React wrapper planned for future release.',
      },
    },
  },
};

export const FormIntegration: Story = {
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <h3>Form Integration Examples</h3>
        <p>Modern Basis buttons work seamlessly with forms across all frameworks:</p>
        
        <div style="display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
          <!-- Vanilla Form -->
          <div style="border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
            <h4>Vanilla HTML Form</h4>
            <form id="vanilla-form" style="display: flex; flex-direction: column; gap: 1rem;">
              <input type="text" placeholder="Name" required style="padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;">
              <input type="email" placeholder="Email" required style="padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;">
              
              <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
                <modern-button type="reset" variant="ghost">Reset</modern-button>
                <modern-button type="submit" variant="primary">Submit</modern-button>
              </div>
            </form>
            
            <script>
              document.getElementById('vanilla-form')?.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Vanilla form submitted!');
              });
            </script>
          </div>
          
          <!-- Simulated Framework Forms -->
          <div style="border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
            <h4>Angular Reactive Form</h4>
            <div style="background: #f8f9fa; padding: 0.5rem; border-radius: 4px; margin: 0.5rem 0;">
              <code style="font-size: 0.75rem; display: block;">${`<form [formGroup]="myForm" (ngSubmit)="onSubmit()">
  <input formControlName="name" placeholder="Name">
  <input formControlName="email" placeholder="Email">
  
  <modern-button 
    type="submit" 
    variant="primary"
    [disabled]="myForm.invalid">
    Submit
  </modern-button>
</form>`}</code>
            </div>
            
            <form style="display: flex; flex-direction: column; gap: 1rem;">
              <input type="text" placeholder="Name (simulated)" style="padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;">
              <input type="email" placeholder="Email (simulated)" style="padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;">
              
              <modern-button type="submit" variant="primary">Angular Submit</modern-button>
            </form>
          </div>
          
          <div style="border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
            <h4>Vue Form</h4>
            <div style="background: #f8f9fa; padding: 0.5rem; border-radius: 4px; margin: 0.5rem 0;">
              <code style="font-size: 0.75rem; display: block;">${`<form @submit.prevent="handleSubmit">
  <input v-model="form.name" placeholder="Name">
  <input v-model="form.email" placeholder="Email">
  
  <Button 
    type="submit" 
    variant="primary"
    :disabled="!isFormValid">
    Submit
  </Button>
</form>`}</code>
            </div>
            
            <form style="display: flex; flex-direction: column; gap: 1rem;">
              <input type="text" placeholder="Name (simulated)" style="padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;">
              <input type="email" placeholder="Email (simulated)" style="padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;">
              
              <modern-button type="submit" variant="primary">Vue Submit</modern-button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Examples of form integration across different frameworks.',
      },
    },
  },
};

export const TypeScriptSupport: Story = {
  render: () => `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <h3>TypeScript Integration</h3>
        <p>Full TypeScript support across all packages with proper type definitions:</p>
        
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          <code style="display: block; white-space: pre-wrap; font-family: monospace;">${`// Type imports available from all packages
import type { 
  ButtonVariant, 
  ButtonSize 
} from '@modern-basis/components';

// Angular
import type { ButtonComponent } from '@modern-basis/angular';

// Vue  
import type { ModernBasisOptions } from '@modern-basis/vue';

// Type-safe usage
const variant: ButtonVariant = 'primary'; // ✅ Valid
const size: ButtonSize = 'md';            // ✅ Valid
const invalid: ButtonVariant = 'purple';  // ❌ Type error

// Event typing
button.addEventListener('click', (event: CustomEvent<{
  variant: ButtonVariant;
  size: ButtonSize; 
  originalEvent: Event;
}>) => {
  // Fully typed event details
  console.log(event.detail.variant);
});`}</code>
        </div>
        
        <div style="border: 1px dashed #ccc; padding: 1rem; border-radius: 8px;">
          <h4>Available Types:</h4>
          <ul style="margin: 0; padding-left: 1.5rem;">
            <li><code>ButtonVariant</code>: 'primary' | 'secondary' | 'accent' | 'neutral' | 'ghost' | 'link'</li>
            <li><code>ButtonSize</code>: 'xs' | 'sm' | 'md' | 'lg' | 'xl'</li>
            <li><code>ModernBasisOptions</code>: Vue plugin configuration</li>
          </ul>
          
          <modern-button variant="primary">
            TypeScript-enabled Button
          </modern-button>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'TypeScript support and type definitions available across all packages.',
      },
    },
  },
};