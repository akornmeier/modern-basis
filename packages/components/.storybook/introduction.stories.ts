import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Introduction',
  parameters: {
    docs: {
      description: {
        component: `
# Modern Basis Design System

A comprehensive design system built with web components for universal framework compatibility.

## Overview

Modern Basis provides a complete design system foundation with:

- **Universal Web Components** built with Lit 3+ for framework-agnostic compatibility
- **Framework Integrations** for Angular, Vue, and React (planned)
- **Design Tokens** following DaisyUI structure for consistent theming
- **Constitutional Compliance** with built-in quality gates and performance requirements

## Quick Start

### Installation

\`\`\`bash
# Core web components
npm install @modern-basis/components

# Framework-specific packages
npm install @modern-basis/angular  # Angular integration
npm install @modern-basis/vue      # Vue integration
npm install @modern-basis/tokens   # Design tokens only
\`\`\`

### Basic Usage

\`\`\`html
<!-- Works in any environment -->
<modern-button variant="primary" size="lg">
  Click me
</modern-button>
\`\`\`

## Architecture

Modern Basis follows a constitutional framework ensuring quality, performance, and consistency across all components.

### Component Structure

- **@modern-basis/components** - Core Lit Web Components
- **@modern-basis/angular** - Angular Wrappers  
- **@modern-basis/vue** - Vue Wrappers
- **@modern-basis/tokens** - Design Tokens

### Constitutional Requirements

- **Render Performance**: <50ms per component
- **Memory Usage**: <1MB per component instance  
- **Bundle Size**: <25KB gzipped per component
- **Accessibility**: WCAG 2.1 AA compliance mandatory
- **Test Coverage**: >80% unit test coverage

## Getting Started

Browse the stories in the sidebar to explore components, design tokens, and framework integration examples.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Welcome: Story = {
  render: () => `
    <div class="max-w-4xl mx-auto">
      <!-- Hero Section -->
      <div class="hero bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl mb-8">
        <div class="hero-content text-center py-12">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold text-primary mb-4">Modern Basis</h1>
            <p class="text-lg mb-6 opacity-90">
              A constitutional design system built with DaisyUI and web components for universal framework compatibility.
            </p>
            <div class="flex gap-3 justify-center">
              <button class="btn btn-primary btn-lg">Get Started</button>
              <button class="btn btn-outline btn-lg">Documentation</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Theme Showcase -->
      <div class="alert alert-info shadow-lg mb-8">
        <div class="flex gap-4 items-start w-full">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6 stroke-2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <div class="flex-1">
            <h3 class="font-bold text-lg mb-2">Complete DaisyUI Theme System Active!</h3>
            <div class="text-sm">Use the theme selector in the toolbar above to experience our three comprehensive themes with full DaisyUI token coverage: Light (OKLCH colors), Dark (OKLCH colors), and High Contrast (WCAG AAA compliant)</div>
          </div>
        </div>
      </div>

      <!-- Feature Cards -->
      <div class="grid md:grid-cols-3 gap-6 mb-8">
        <div class="card bg-base-200 shadow-md border border-base-300">
          <div class="card-body">
            <h2 class="card-title text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="w-6 h-6 stroke-current stroke-2 shrink-0">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Universal Components
            </h2>
            <p class="text-sm opacity-80">
              Lit web components that work in any framework or vanilla JavaScript environment with DaisyUI styling.
            </p>
            <div class="card-actions justify-end">
              <div class="badge badge-primary badge-outline">Web Components</div>
            </div>
          </div>
        </div>

        <div class="card bg-base-200 shadow-md border border-base-300">
          <div class="card-body">
            <h2 class="card-title text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="w-6 h-6 stroke-current stroke-2 shrink-0">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Framework Integration
            </h2>
            <p class="text-sm opacity-80">
              Native integrations for Angular and Vue with TypeScript support and framework-specific APIs.
            </p>
            <div class="card-actions justify-end">
              <div class="badge badge-secondary badge-outline">Angular</div>
              <div class="badge badge-secondary badge-outline">Vue</div>
            </div>
          </div>
        </div>

        <div class="card bg-base-200 shadow-md border border-base-300">
          <div class="card-body">
            <h2 class="card-title text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="w-6 h-6 stroke-current stroke-2 shrink-0">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Constitutional Quality
            </h2>
            <p class="text-sm opacity-80">
              Built-in quality gates ensuring performance, accessibility, and consistency with DaisyUI foundation.
            </p>
            <div class="card-actions justify-end">
              <div class="badge badge-accent badge-outline">WCAG AAA</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Component Showcase -->
      <div class="card bg-base-100 shadow-lg border border-primary/20">
        <div class="card-body">
          <h2 class="card-title text-lg mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="w-6 h-6 stroke-current stroke-2 text-primary shrink-0">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Component Example
          </h2>

          <div class="mockup-code bg-base-300 mb-4 text-base-content">
            <pre data-prefix="$"><code>npm install @modern-basis/components</code></pre>
            <pre data-prefix=">" class="text-warning"><code>installing...</code></pre>
            <pre data-prefix=">" class="text-success"><code>Done!</code></pre>
          </div>

          <div class="bg-base-200 rounded-lg p-4 mb-4">
            <code class="text-sm">
              &lt;modern-button variant="primary" size="lg"&gt;<br/>
              &nbsp;&nbsp;Get Started<br/>
              &lt;/modern-button&gt;
            </code>
          </div>

          <div class="flex flex-wrap gap-3 items-center">
            <modern-button variant="primary" size="lg">Get Started</modern-button>
            <button class="btn btn-secondary">DaisyUI Button</button>
            <button class="btn btn-accent btn-outline">Accent Outline</button>
            <button class="btn btn-ghost">Ghost Button</button>
          </div>

          <div class="card-actions justify-end mt-4">
            <button class="btn btn-primary btn-sm">View Components</button>
            <button class="btn btn-outline btn-sm">View Tokens</button>
          </div>
        </div>
      </div>

      <!-- Stats Section -->
      <div class="stats stats-vertical lg:stats-horizontal shadow-lg bg-base-200 w-full mt-8">
        <div class="stat">
          <div class="stat-figure text-primary opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current stroke-2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </div>
          <div class="stat-title">Performance</div>
          <div class="stat-value text-primary">&lt;50ms</div>
          <div class="stat-desc">Render time per component</div>
        </div>

        <div class="stat">
          <div class="stat-figure text-secondary opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current stroke-2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <div class="stat-title">Bundle Size</div>
          <div class="stat-value text-secondary">&lt;25KB</div>
          <div class="stat-desc">Gzipped per component</div>
        </div>

        <div class="stat">
          <div class="stat-figure text-accent opacity-80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current stroke-2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
            </svg>
          </div>
          <div class="stat-title">Accessibility</div>
          <div class="stat-value text-accent">WCAG AAA</div>
          <div class="stat-desc">High contrast theme</div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-8 p-6">
        <p class="text-lg opacity-75 mb-4">
          Explore the sidebar to discover components, design tokens, and framework integration examples.
        </p>
        <div class="flex gap-2 justify-center">
          <div class="badge badge-lg badge-primary">3 Themes</div>
          <div class="badge badge-lg badge-secondary">DaisyUI Powered</div>
          <div class="badge badge-lg badge-accent">Web Components</div>
        </div>
      </div>
    </div>
  `
};