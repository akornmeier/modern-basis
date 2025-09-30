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
  <div class="flex items-center gap-4 p-4 bg-base-100 border border-base-300 rounded-lg">
    <div
      class="color-preview border border-base-300"
      style="background-color: ${value}"
      title="${tokenName}: ${value}"
    ></div>
    <div class="flex-1 min-w-0">
      <code class="block font-mono text-sm font-semibold text-primary mb-1">--${tokenName}</code>
      <span class="block text-xs opacity-75 font-mono">${value}</span>
      ${description ? `<p class="mt-2 text-sm opacity-75">${description}</p>` : ''}
    </div>
  </div>
`;

// Helper function to create typography samples
const createTypographySample = (tokenName: string, value: string, sample: string) => `
  <div class="flex items-center gap-8 p-4 bg-base-100 border border-base-300 rounded-lg">
    <div class="flex-1" style="font-size: ${value}">${sample}</div>
    <div class="min-w-48">
      <code class="block font-mono text-sm font-semibold text-primary mb-1">--${tokenName}</code>
      <span class="block text-xs opacity-75 font-mono">${value}</span>
    </div>
  </div>
`;

// Helper function to create spacing samples
const createSpacingSample = (tokenName: string, value: string) => `
  <div class="flex items-center gap-8 p-4 bg-base-100 border border-base-300 rounded-lg">
    <div class="bg-primary rounded-sm opacity-70 flex-shrink-0" style="width: ${value}; height: ${value}"></div>
    <div class="flex-1">
      <code class="block font-mono text-sm font-semibold text-primary mb-1">--${tokenName}</code>
      <span class="block text-xs opacity-75 font-mono">${value}</span>
    </div>
  </div>
`;

export const ColorTokens: Story = {
  render: () => `
    <style>
      .color-preview {
        width: 3rem;
        height: 3rem;
        border-radius: 0.5rem;
        flex-shrink: 0;
      }
    </style>

    <div class="space-y-8">
      <div>
        <h3 class="text-2xl font-bold mb-4">Primary Colors</h3>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          ${createColorSwatch('primary', lightColorTokens.primary, 'Main brand color')}
          ${createColorSwatch('primary-focus', lightColorTokens['primary-focus'], 'Hover/focus state')}
          ${createColorSwatch('primary-content', lightColorTokens['primary-content'], 'Text on primary background')}
        </div>
      </div>

      <div>
        <h3 class="text-2xl font-bold mb-4">Secondary Colors</h3>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          ${createColorSwatch('secondary', lightColorTokens.secondary, 'Secondary brand color')}
          ${createColorSwatch('secondary-focus', lightColorTokens['secondary-focus'], 'Hover/focus state')}
          ${createColorSwatch('secondary-content', lightColorTokens['secondary-content'], 'Text on secondary background')}
        </div>
      </div>

      <div>
        <h3 class="text-2xl font-bold mb-4">Accent Colors</h3>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          ${createColorSwatch('accent', lightColorTokens.accent, 'Accent color for highlights')}
          ${createColorSwatch('accent-focus', lightColorTokens['accent-focus'], 'Hover/focus state')}
          ${createColorSwatch('accent-content', lightColorTokens['accent-content'], 'Text on accent background')}
        </div>
      </div>

      <div>
        <h3 class="text-2xl font-bold mb-4">Neutral Colors</h3>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          ${createColorSwatch('neutral', lightColorTokens.neutral, 'Neutral color')}
          ${createColorSwatch('neutral-focus', lightColorTokens['neutral-focus'], 'Hover/focus state')}
          ${createColorSwatch('neutral-content', lightColorTokens['neutral-content'], 'Text on neutral background')}
        </div>
      </div>

      <div>
        <h3 class="text-2xl font-bold mb-4">Base Colors</h3>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          ${createColorSwatch('base-100', lightColorTokens['base-100'], 'Lightest base color')}
          ${createColorSwatch('base-200', lightColorTokens['base-200'], 'Light base color')}
          ${createColorSwatch('base-300', lightColorTokens['base-300'], 'Medium base color')}
          ${createColorSwatch('base-content', lightColorTokens['base-content'], 'Main text color')}
        </div>
      </div>

      <div>
        <h3 class="text-2xl font-bold mb-4">Semantic Colors</h3>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
    <div class="space-y-6">
      <h3 class="text-2xl font-bold">Font Sizes</h3>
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
    <div class="space-y-6">
      <h3 class="text-2xl font-bold">Spacing Scale</h3>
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
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div class="card bg-base-100 border border-base-300">
        <div class="card-body items-center text-center">
          <div class="w-20 h-20 bg-primary mb-4" style="border-radius: ${radiusTokens.none}"></div>
          <code class="font-mono text-sm font-semibold text-primary mb-1">--radius-none</code>
          <div class="text-xs opacity-75 font-mono">${radiusTokens.none}</div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body items-center text-center">
          <div class="w-20 h-20 bg-primary mb-4" style="border-radius: ${radiusTokens.sm}"></div>
          <code class="font-mono text-sm font-semibold text-primary mb-1">--radius-sm</code>
          <div class="text-xs opacity-75 font-mono">${radiusTokens.sm}</div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body items-center text-center">
          <div class="w-20 h-20 bg-primary mb-4" style="border-radius: ${radiusTokens.md}"></div>
          <code class="font-mono text-sm font-semibold text-primary mb-1">--radius-md</code>
          <div class="text-xs opacity-75 font-mono">${radiusTokens.md}</div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body items-center text-center">
          <div class="w-20 h-20 bg-primary mb-4" style="border-radius: ${radiusTokens.lg}"></div>
          <code class="font-mono text-sm font-semibold text-primary mb-1">--radius-lg</code>
          <div class="text-xs opacity-75 font-mono">${radiusTokens.lg}</div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body items-center text-center">
          <div class="w-20 h-20 bg-primary mb-4" style="border-radius: ${radiusTokens.xl}"></div>
          <code class="font-mono text-sm font-semibold text-primary mb-1">--radius-xl</code>
          <div class="text-xs opacity-75 font-mono">${radiusTokens.xl}</div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body items-center text-center">
          <div class="w-20 h-20 bg-primary mb-4" style="border-radius: ${radiusTokens.full}"></div>
          <code class="font-mono text-sm font-semibold text-primary mb-1">--radius-full</code>
          <div class="text-xs opacity-75 font-mono">${radiusTokens.full}</div>
        </div>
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