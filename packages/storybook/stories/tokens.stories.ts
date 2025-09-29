import type { Meta, StoryObj } from '@storybook/web-components-vite';
// import { html } from 'lit'; // Not needed for string-based stories

// Import design tokens
import { 
  lightColorTokens, 
  darkColorTokens,
  sizeTokens,
  radiusTokens,
  typographyTokens
} from '@modern-basis/tokens';

const meta: Meta = {
  title: 'Design System/Tokens',
  parameters: {
    docs: {
      description: {
        component: `
# Design Tokens

The foundation of the Modern Basis design system. These tokens ensure consistency across all components and provide a systematic approach to design decisions.

## Token Categories

- **Colors**: Semantic color palette with light and dark theme support
- **Typography**: Font families, sizes, weights, and line heights
- **Spacing**: Consistent spacing scale for margins, padding, and gaps
- **Border Radius**: Consistent corner radius values
- **Elevations**: Shadow and depth system

All tokens are available as CSS custom properties and can be used directly in your styles.
        `
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// Helper function to create color swatches
const createColorSwatch = (tokenName: string, value: string, description?: string) => `
  <div class="color-swatch">
    <div 
      class="color-preview" 
      style="background-color: ${value}"
      title="${tokenName}: ${value}"
    ></div>
    <div class="color-info">
      <code class="color-name">--${tokenName}</code>
      <span class="color-value">${value}</span>
      ${description ? `<p class="color-description">${description}</p>` : ''}
    </div>
  </div>
`;

// Helper function to create typography samples
const createTypographySample = (tokenName: string, value: string, sample: string) => `
  <div class="typography-sample">
    <div class="typography-preview" style="font-size: ${value}">${sample}</div>
    <div class="typography-info">
      <code class="typography-name">--${tokenName}</code>
      <span class="typography-value">${value}</span>
    </div>
  </div>
`;

// Helper function to create spacing samples
const createSpacingSample = (tokenName: string, value: string) => `
  <div class="spacing-sample">
    <div class="spacing-preview" style="width: ${value}; height: ${value}"></div>
    <div class="spacing-info">
      <code class="spacing-name">--${tokenName}</code>
      <span class="spacing-value">${value}</span>
    </div>
  </div>
`;

export const ColorTokens: Story = {
  render: () => `
    <style>
      .tokens-grid {
        display: grid;
        gap: 2rem;
        margin: 2rem 0;
      }
      
      .token-section h3 {
        margin-bottom: 1rem;
        color: var(--base-content, #1f2937);
        font-size: 1.5rem;
        font-weight: 600;
      }
      
      .color-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
      }
      
      .color-swatch {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border: 1px solid var(--neutral-200, #e5e7eb);
        border-radius: var(--radius-md, 0.375rem);
        background: var(--base-100, #ffffff);
      }
      
      .color-preview {
        width: 3rem;
        height: 3rem;
        border-radius: var(--radius-md, 0.375rem);
        border: 1px solid var(--neutral-200, #e5e7eb);
        flex-shrink: 0;
      }
      
      .color-info {
        flex: 1;
        min-width: 0;
      }
      
      .color-name {
        display: block;
        font-family: 'Monaco', 'Menlo', monospace;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--primary, #3b82f6);
        margin-bottom: 0.25rem;
      }
      
      .color-value {
        display: block;
        font-size: 0.75rem;
        color: var(--base-content-secondary, #6b7280);
        font-family: 'Monaco', 'Menlo', monospace;
      }
      
      .color-description {
        margin: 0.5rem 0 0 0;
        font-size: 0.875rem;
        color: var(--base-content-secondary, #6b7280);
      }
    </style>
    
    <div class="tokens-grid">
      <div class="token-section">
        <h3>Primary Colors</h3>
        <div class="color-grid">
          ${createColorSwatch('primary', lightColorTokens.primary, 'Main brand color')}
          ${createColorSwatch('primary-focus', lightColorTokens['primary-focus'], 'Hover/focus state')}
          ${createColorSwatch('primary-content', lightColorTokens['primary-content'], 'Text on primary background')}
        </div>
      </div>
      
      <div class="token-section">
        <h3>Secondary Colors</h3>
        <div class="color-grid">
          ${createColorSwatch('secondary', lightColorTokens.secondary, 'Secondary brand color')}
          ${createColorSwatch('secondary-focus', lightColorTokens['secondary-focus'], 'Hover/focus state')}
          ${createColorSwatch('secondary-content', lightColorTokens['secondary-content'], 'Text on secondary background')}
        </div>
      </div>
      
      <div class="token-section">
        <h3>Accent Colors</h3>
        <div class="color-grid">
          ${createColorSwatch('accent', lightColorTokens.accent, 'Accent color for highlights')}
          ${createColorSwatch('accent-focus', lightColorTokens['accent-focus'], 'Hover/focus state')}
          ${createColorSwatch('accent-content', lightColorTokens['accent-content'], 'Text on accent background')}
        </div>
      </div>
      
      <div class="token-section">
        <h3>Neutral Colors</h3>
        <div class="color-grid">
          ${createColorSwatch('neutral', lightColorTokens.neutral, 'Neutral color')}
          ${createColorSwatch('neutral-focus', lightColorTokens['neutral-focus'], 'Hover/focus state')}
          ${createColorSwatch('neutral-content', lightColorTokens['neutral-content'], 'Text on neutral background')}
        </div>
      </div>
      
      <div class="token-section">
        <h3>Base Colors</h3>
        <div class="color-grid">
          ${createColorSwatch('base-100', lightColorTokens['base-100'], 'Lightest base color')}
          ${createColorSwatch('base-200', lightColorTokens['base-200'], 'Light base color')}
          ${createColorSwatch('base-300', lightColorTokens['base-300'], 'Medium base color')}
          ${createColorSwatch('base-content', lightColorTokens['base-content'], 'Main text color')}
        </div>
      </div>
      
      <div class="token-section">
        <h3>Semantic Colors</h3>
        <div class="color-grid">
          ${createColorSwatch('info', lightColorTokens.info, 'Informational messages')}
          ${createColorSwatch('success', lightColorTokens.success, 'Success states')}
          ${createColorSwatch('warning', lightColorTokens.warning, 'Warning states')}
          ${createColorSwatch('error', lightColorTokens.error, 'Error states')}
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Color tokens provide the semantic color palette for the design system. Each color has focus states and content colors for optimal contrast.',
      },
    },
  },
};

export const Typography: Story = {
  render: () => `
    <style>
      .typography-grid {
        display: grid;
        gap: 1.5rem;
        margin: 2rem 0;
      }
      
      .typography-sample {
        display: flex;
        align-items: center;
        gap: 2rem;
        padding: 1rem;
        border: 1px solid var(--neutral-200, #e5e7eb);
        border-radius: var(--radius-md, 0.375rem);
        background: var(--base-100, #ffffff);
      }
      
      .typography-preview {
        flex: 1;
        color: var(--base-content, #1f2937);
        font-family: var(--font-family-base, system-ui);
      }
      
      .typography-info {
        min-width: 200px;
      }
      
      .typography-name {
        display: block;
        font-family: 'Monaco', 'Menlo', monospace;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--primary, #3b82f6);
        margin-bottom: 0.25rem;
      }
      
      .typography-value {
        display: block;
        font-size: 0.75rem;
        color: var(--base-content-secondary, #6b7280);
        font-family: 'Monaco', 'Menlo', monospace;
      }
    </style>
    
    <div class="typography-grid">
      <h3>Font Sizes</h3>
      ${createTypographySample('font-size-xs', typographyTokens.fontSize.xs, 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-sm', typographyTokens.fontSize.sm, 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-md', typographyTokens.fontSize.md, 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-lg', typographyTokens.fontSize.lg, 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-xl', typographyTokens.fontSize.xl, 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-2xl', typographyTokens.fontSize['2xl'], 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-3xl', typographyTokens.fontSize['3xl'], 'The quick brown fox jumps over the lazy dog')}
      ${createTypographySample('font-size-4xl', typographyTokens.fontSize['4xl'], 'The quick brown fox')}
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Typography tokens define the font size scale used throughout the design system.',
      },
    },
  },
};

export const Spacing: Story = {
  render: () => `
    <style>
      .spacing-grid {
        display: grid;
        gap: 1rem;
        margin: 2rem 0;
      }
      
      .spacing-sample {
        display: flex;
        align-items: center;
        gap: 2rem;
        padding: 1rem;
        border: 1px solid var(--neutral-200, #e5e7eb);
        border-radius: var(--radius-md, 0.375rem);
        background: var(--base-100, #ffffff);
      }
      
      .spacing-preview {
        background-color: var(--primary, #3b82f6);
        border-radius: var(--radius-sm, 0.25rem);
        opacity: 0.7;
        flex-shrink: 0;
      }
      
      .spacing-info {
        flex: 1;
      }
      
      .spacing-name {
        display: block;
        font-family: 'Monaco', 'Menlo', monospace;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--primary, #3b82f6);
        margin-bottom: 0.25rem;
      }
      
      .spacing-value {
        display: block;
        font-size: 0.75rem;
        color: var(--base-content-secondary, #6b7280);
        font-family: 'Monaco', 'Menlo', monospace;
      }
    </style>
    
    <div class="spacing-grid">
      <h3>Spacing Scale</h3>
      ${createSpacingSample('size-0', sizeTokens[0])}
      ${createSpacingSample('size-1', sizeTokens[1])}
      ${createSpacingSample('size-2', sizeTokens[2])}
      ${createSpacingSample('size-3', sizeTokens[3])}
      ${createSpacingSample('size-4', sizeTokens[4])}
      ${createSpacingSample('size-5', sizeTokens[5])}
      ${createSpacingSample('size-6', sizeTokens[6])}
      ${createSpacingSample('size-7', sizeTokens[7])}
      ${createSpacingSample('size-8', sizeTokens[8])}
      ${createSpacingSample('size-9', sizeTokens[9])}
      ${createSpacingSample('size-10', sizeTokens[10])}
      ${createSpacingSample('size-12', sizeTokens[12])}
      ${createSpacingSample('size-16', sizeTokens[16])}
      ${createSpacingSample('size-20', sizeTokens[20])}
      ${createSpacingSample('size-24', sizeTokens[24])}
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Spacing tokens provide a consistent scale for margins, padding, and gaps throughout the design system.',
      },
    },
  },
};

export const BorderRadius: Story = {
  render: () => `
    <style>
      .radius-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin: 2rem 0;
      }
      
      .radius-sample {
        text-align: center;
        padding: 1rem;
        border: 1px solid var(--neutral-200, #e5e7eb);
        background: var(--base-100, #ffffff);
      }
      
      .radius-preview {
        width: 80px;
        height: 80px;
        background-color: var(--primary, #3b82f6);
        margin: 0 auto 1rem auto;
      }
      
      .radius-name {
        display: block;
        font-family: 'Monaco', 'Menlo', monospace;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--primary, #3b82f6);
        margin-bottom: 0.25rem;
      }
      
      .radius-value {
        font-size: 0.75rem;
        color: var(--base-content-secondary, #6b7280);
        font-family: 'Monaco', 'Menlo', monospace;
      }
    </style>
    
    <div class="radius-grid">
      <div class="radius-sample">
        <div class="radius-preview" style="border-radius: ${radiusTokens.none}"></div>
        <code class="radius-name">--radius-none</code>
        <div class="radius-value">${radiusTokens.none}</div>
      </div>
      
      <div class="radius-sample">
        <div class="radius-preview" style="border-radius: ${radiusTokens.sm}"></div>
        <code class="radius-name">--radius-sm</code>
        <div class="radius-value">${radiusTokens.sm}</div>
      </div>
      
      <div class="radius-sample">
        <div class="radius-preview" style="border-radius: ${radiusTokens.md}"></div>
        <code class="radius-name">--radius-md</code>
        <div class="radius-value">${radiusTokens.md}</div>
      </div>
      
      <div class="radius-sample">
        <div class="radius-preview" style="border-radius: ${radiusTokens.lg}"></div>
        <code class="radius-name">--radius-lg</code>
        <div class="radius-value">${radiusTokens.lg}</div>
      </div>
      
      <div class="radius-sample">
        <div class="radius-preview" style="border-radius: ${radiusTokens.xl}"></div>
        <code class="radius-name">--radius-xl</code>
        <div class="radius-value">${radiusTokens.xl}</div>
      </div>
      
      <div class="radius-sample">
        <div class="radius-preview" style="border-radius: ${radiusTokens.full}"></div>
        <code class="radius-name">--radius-full</code>
        <div class="radius-value">${radiusTokens.full}</div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Border radius tokens provide consistent corner radius values for components.',
      },
    },
  },
};