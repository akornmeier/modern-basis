import type { Meta, StoryObj } from '@storybook/web-components';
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
    <div style="font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem;">
      <h1 style="color: var(--primary, #0066ff); margin-bottom: 1rem;">
        Welcome to Modern Basis
      </h1>
      
      <p style="font-size: 1.125rem; color: var(--base-content, #1f2937); margin-bottom: 2rem;">
        A constitutional design system built with web components for universal framework compatibility.
      </p>
      
      <div style="display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); margin: 2rem 0;">
        <div style="padding: 1.5rem; border: 1px solid var(--neutral-200, #e5e7eb); border-radius: var(--radius-md, 0.375rem);">
          <h3 style="margin: 0 0 1rem 0; color: var(--primary, #0066ff);">Universal Components</h3>
          <p style="margin: 0; color: var(--base-content-secondary, #6b7280);">
            Lit web components that work in any framework or vanilla JavaScript environment.
          </p>
        </div>
        
        <div style="padding: 1.5rem; border: 1px solid var(--neutral-200, #e5e7eb); border-radius: var(--radius-md, 0.375rem);">
          <h3 style="margin: 0 0 1rem 0; color: var(--primary, #0066ff);">Framework Integration</h3>
          <p style="margin: 0; color: var(--base-content-secondary, #6b7280);">
            Native integrations for Angular and Vue with TypeScript support and framework-specific APIs.
          </p>
        </div>
        
        <div style="padding: 1.5rem; border: 1px solid var(--neutral-200, #e5e7eb); border-radius: var(--radius-md, 0.375rem);">
          <h3 style="margin: 0 0 1rem 0; color: var(--primary, #0066ff);">Constitutional Quality</h3>
          <p style="margin: 0; color: var(--base-content-secondary, #6b7280);">
            Built-in quality gates ensuring performance, accessibility, and consistency.
          </p>
        </div>
      </div>
      
      <div style="margin: 2rem 0; padding: 1.5rem; background: var(--base-100, #ffffff); border: 1px solid var(--primary, #0066ff); border-radius: var(--radius-md, 0.375rem);">
        <h3 style="margin: 0 0 1rem 0;">Quick Example</h3>
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 4px; margin: 1rem 0;">
          <code style="color: #e83e8c;">&lt;modern-button variant="primary" size="lg"&gt;<br/>
          &nbsp;&nbsp;Get Started<br/>
          &lt;/modern-button&gt;</code>
        </div>
        <modern-button variant="primary" size="lg" style="margin-top: 1rem;">
          Get Started
        </modern-button>
      </div>
      
      <div style="margin-top: 3rem; text-align: center; color: var(--base-content-secondary, #6b7280);">
        <p>Explore the sidebar to discover components, design tokens, and integration examples.</p>
      </div>
    </div>
  `
};