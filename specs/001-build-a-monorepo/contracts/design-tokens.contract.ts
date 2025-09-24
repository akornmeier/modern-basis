/**
 * Design Tokens Contract
 * Defines the structure for DaisyUI-compatible design tokens
 */

/**
 * Main design token registry following DaisyUI structure
 */
export interface DesignTokenRegistry {
  /** Color token definitions */
  colors: ColorTokens;
  
  /** Size and spacing tokens */
  sizes: SizeTokens;
  
  /** Border radius tokens */
  radius: RadiusTokens;
  
  /** Typography tokens */
  typography: TypographyTokens;
  
  /** Animation and transition tokens */
  animations: AnimationTokens;
  
  /** Theme metadata */
  metadata: ThemeMetadata;
}

/**
 * DaisyUI semantic color tokens
 */
export interface ColorTokens {
  /** Primary brand color */
  primary: ColorToken;
  'primary-content': ColorToken;
  
  /** Secondary brand color */
  secondary: ColorToken;
  'secondary-content': ColorToken;
  
  /** Accent brand color */
  accent: ColorToken;
  'accent-content': ColorToken;
  
  /** Neutral colors */
  neutral: ColorToken;
  'neutral-content': ColorToken;
  
  /** Base surface colors */
  'base-100': ColorToken;
  'base-200': ColorToken;
  'base-300': ColorToken;
  'base-content': ColorToken;
  
  /** Semantic feedback colors */
  info: ColorToken;
  'info-content': ColorToken;
  success: ColorToken;
  'success-content': ColorToken;
  warning: ColorToken;
  'warning-content': ColorToken;
  error: ColorToken;
  'error-content': ColorToken;
}

export interface ColorToken {
  /** Color value in any CSS format (hex, rgb, hsl, oklch) */
  value: string;
  
  /** Human-readable name */
  name: string;
  
  /** Usage description */
  description: string;
  
  /** WCAG contrast ratio when used with content color */
  contrast: number;
  
  /** Whether this color passes WCAG AA (4.5:1) */
  wcagAA: boolean;
  
  /** Whether this color passes WCAG AAA (7:1) */
  wcagAAA: boolean;
}

/**
 * DaisyUI size tokens for components
 */
export interface SizeTokens {
  /** Base size for selectors (checkbox, toggle, badge) */
  'size-selector': SizeToken;
  
  /** Base size for fields (button, input, select, tab) */
  'size-field': SizeToken;
  
  /** Component-specific size variations */
  components: {
    button: ComponentSizeTokens;
    input: ComponentSizeTokens;
    badge: ComponentSizeTokens;
  };
}

export interface SizeToken {
  /** Size value in CSS units */
  value: string;
  
  /** Calculated pixel value for reference */
  pixels: number;
  
  /** Usage description */
  description: string;
}

export interface ComponentSizeTokens {
  xs: SizeToken;
  sm: SizeToken;
  md: SizeToken;
  lg: SizeToken;
  xl: SizeToken;
}

/**
 * DaisyUI radius tokens
 */
export interface RadiusTokens {
  /** Border radius for selectors */
  'radius-selector': RadiusToken;
  
  /** Border radius for fields */
  'radius-field': RadiusToken;
  
  /** Border radius for boxes */
  'radius-box': RadiusToken;
}

export interface RadiusToken {
  /** Radius value in CSS units */
  value: string;
  
  /** Calculated pixel value for reference */
  pixels: number;
  
  /** Usage description */
  description: string;
}

/**
 * Typography token definitions
 */
export interface TypographyTokens {
  /** Font family stacks */
  fontFamily: {
    sans: TypographyToken;
    serif: TypographyToken;
    mono: TypographyToken;
  };
  
  /** Font size scale */
  fontSize: {
    xs: TypographyToken;
    sm: TypographyToken;
    base: TypographyToken;
    lg: TypographyToken;
    xl: TypographyToken;
    '2xl': TypographyToken;
    '3xl': TypographyToken;
  };
  
  /** Font weight scale */
  fontWeight: {
    normal: TypographyToken;
    medium: TypographyToken;
    semibold: TypographyToken;
    bold: TypographyToken;
  };
  
  /** Line height scale */
  lineHeight: {
    tight: TypographyToken;
    normal: TypographyToken;
    relaxed: TypographyToken;
  };
}

export interface TypographyToken {
  /** CSS value */
  value: string;
  
  /** Human-readable name */
  name: string;
  
  /** Usage description */
  description: string;
}

/**
 * Animation and transition tokens
 */
export interface AnimationTokens {
  /** Transition duration options */
  duration: {
    fast: AnimationToken;
    normal: AnimationToken;
    slow: AnimationToken;
  };
  
  /** Easing functions */
  easing: {
    linear: AnimationToken;
    ease: AnimationToken;
    'ease-in': AnimationToken;
    'ease-out': AnimationToken;
    'ease-in-out': AnimationToken;
  };
  
  /** Common transition properties */
  transitions: {
    colors: AnimationToken;
    opacity: AnimationToken;
    shadow: AnimationToken;
    transform: AnimationToken;
  };
}

export interface AnimationToken {
  /** CSS value */
  value: string;
  
  /** Human-readable name */
  name: string;
  
  /** Usage description */
  description: string;
}

/**
 * Theme metadata and configuration
 */
export interface ThemeMetadata {
  /** Theme name */
  name: string;
  
  /** Theme version */
  version: string;
  
  /** Color scheme (light/dark) */
  colorScheme: 'light' | 'dark';
  
  /** Whether this is the default theme */
  default: boolean;
  
  /** Whether this is the preferred dark theme */
  prefersDark: boolean;
  
  /** Theme author/maintainer */
  author: string;
  
  /** Theme description */
  description: string;
  
  /** Creation/modification timestamp */
  timestamp: string;
}

/**
 * Token resolution interface for runtime token access
 */
export interface TokenResolver {
  /** Get a specific token value */
  getToken(path: string): string | undefined;
  
  /** Get color token with contrast information */
  getColorToken(name: keyof ColorTokens): ColorToken;
  
  /** Get size token for a component */
  getSizeToken(component: string, size: string): SizeToken;
  
  /** Get all tokens for a specific category */
  getCategoryTokens(category: keyof DesignTokenRegistry): any;
  
  /** Check if token exists */
  hasToken(path: string): boolean;
  
  /** Get computed CSS custom property value */
  getCSSValue(propertyName: string): string;
  
  /** Validate token structure */
  validate(): TokenValidationResult;
}

export interface TokenValidationResult {
  /** Whether all tokens are valid */
  valid: boolean;
  
  /** Validation errors found */
  errors: TokenValidationError[];
  
  /** Warnings about token usage */
  warnings: TokenValidationWarning[];
}

export interface TokenValidationError {
  /** Token path that failed validation */
  path: string;
  
  /** Error type */
  type: 'missing' | 'invalid-value' | 'invalid-format' | 'accessibility-violation';
  
  /** Error message */
  message: string;
  
  /** Suggested fix */
  suggestion: string;
}

export interface TokenValidationWarning {
  /** Token path */
  path: string;
  
  /** Warning type */
  type: 'suboptimal-contrast' | 'deprecated' | 'unused';
  
  /** Warning message */
  message: string;
  
  /** Suggested improvement */
  suggestion: string;
}

/**
 * Token transformation interface for build-time processing
 */
export interface TokenTransformer {
  /** Transform tokens to CSS custom properties */
  toCSSCustomProperties(): string;
  
  /** Transform tokens to JavaScript object */
  toJavaScript(): string;
  
  /** Transform tokens to SCSS variables */
  toSCSS(): string;
  
  /** Transform for specific framework needs */
  transformFor(framework: 'angular' | 'vue' | 'react'): string;
  
  /** Optimize tokens for production */
  optimize(): DesignTokenRegistry;
  
  /** Extract only tokens used by specific components */
  extractUsedTokens(components: string[]): DesignTokenRegistry;
}