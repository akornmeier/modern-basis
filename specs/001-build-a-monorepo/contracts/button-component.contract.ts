/**
 * Button Component Contract
 * Defines the API interface for cross-framework button component
 */

export interface ButtonProps {
  /** Visual variant following DaisyUI design system */
  variant?: 'primary' | 'secondary' | 'accent' | 'neutral' | 'ghost' | 'outline';
  
  /** Size variant following DaisyUI size tokens */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Button type for form interaction */
  type?: 'button' | 'submit' | 'reset';
  
  /** Disabled state - prevents interaction */
  disabled?: boolean;
  
  /** Loading state - shows loading indicator */
  loading?: boolean;
  
  /** Additional CSS classes for customization */
  className?: string;
  
  /** Accessibility label when content is not descriptive */
  ariaLabel?: string;
  
  /** Additional ARIA attributes */
  ariaDescribedBy?: string;
  ariaPressed?: boolean;
  
  /** Click event handler */
  onClick?: (event: ButtonClickEvent) => void;
  
  /** Focus event handler */
  onFocus?: (event: ButtonFocusEvent) => void;
  
  /** Blur event handler */
  onBlur?: (event: ButtonBlurEvent) => void;
  
  /** Content to display inside button */
  children?: React.ReactNode | string;
}

export interface ButtonClickEvent {
  /** Original DOM event */
  nativeEvent: MouseEvent | KeyboardEvent;
  
  /** Button element reference */
  target: HTMLButtonElement;
  
  /** Prevent default behavior */
  preventDefault(): void;
  
  /** Stop event propagation */
  stopPropagation(): void;
}

export interface ButtonFocusEvent {
  /** Original DOM event */
  nativeEvent: FocusEvent;
  
  /** Button element reference */
  target: HTMLButtonElement;
}

export interface ButtonBlurEvent {
  /** Original DOM event */
  nativeEvent: FocusEvent;
  
  /** Button element reference */
  target: HTMLButtonElement;
}

export interface ButtonState {
  /** Current interaction state */
  state: 'idle' | 'hover' | 'active' | 'focus' | 'disabled' | 'loading';
  
  /** Whether button has focus */
  focused: boolean;
  
  /** Whether button is being pressed */
  pressed: boolean;
  
  /** Whether button is in loading state */
  loading: boolean;
  
  /** Whether button is disabled */
  disabled: boolean;
}

/**
 * Core button logic interface for framework adapters
 */
export interface ButtonCore {
  /** Initialize button with props */
  initialize(props: ButtonProps): void;
  
  /** Update button props */
  update(props: Partial<ButtonProps>): void;
  
  /** Handle click interaction */
  handleClick(event: MouseEvent | KeyboardEvent): void;
  
  /** Handle focus event */
  handleFocus(event: FocusEvent): void;
  
  /** Handle blur event */
  handleBlur(event: FocusEvent): void;
  
  /** Handle key press */
  handleKeyPress(event: KeyboardEvent): void;
  
  /** Get current button state */
  getState(): ButtonState;
  
  /** Get computed CSS classes */
  getClasses(): string[];
  
  /** Get ARIA attributes */
  getAriaAttributes(): Record<string, string>;
  
  /** Cleanup resources */
  destroy(): void;
}

/**
 * Framework adapter interface
 */
export interface FrameworkAdapter<TComponent = any> {
  /** Framework identifier */
  framework: 'angular' | 'vue';
  
  /** Create component instance */
  create(props: ButtonProps): TComponent;
  
  /** Update component props */
  update(component: TComponent, props: Partial<ButtonProps>): void;
  
  /** Destroy component */
  destroy(component: TComponent): void;
  
  /** Get component element reference */
  getElement(component: TComponent): HTMLButtonElement;
}

/**
 * Design token interface for button styling
 */
export interface ButtonTokens {
  /** Color tokens for each variant */
  colors: {
    [K in ButtonProps['variant'] & string]: {
      background: string;
      text: string;
      border: string;
      hover: {
        background: string;
        text: string;
        border: string;
      };
      active: {
        background: string;
        text: string;
        border: string;
      };
      disabled: {
        background: string;
        text: string;
        border: string;
      };
    };
  };
  
  /** Size tokens for each size variant */
  sizes: {
    [K in ButtonProps['size'] & string]: {
      fontSize: string;
      padding: string;
      height: string;
      borderRadius: string;
    };
  };
  
  /** Animation tokens */
  animations: {
    transition: string;
    duration: string;
    easing: string;
  };
  
  /** Focus ring tokens */
  focus: {
    ring: string;
    offset: string;
    color: string;
  };
}

/**
 * Performance monitoring interface
 */
export interface ButtonPerformanceMetrics {
  /** Initial render time in milliseconds */
  renderTime: number;
  
  /** Memory usage in bytes */
  memoryUsage: number;
  
  /** Bundle size in bytes */
  bundleSize: number;
  
  /** Interaction response time */
  interactionTime: number;
}

/**
 * Testing interface for component validation
 */
export interface ButtonTestAPI {
  /** Simulate click interaction */
  click(): Promise<void>;
  
  /** Simulate keyboard activation */
  pressEnter(): Promise<void>;
  pressSpace(): Promise<void>;
  
  /** Focus the button */
  focus(): Promise<void>;
  
  /** Blur the button */
  blur(): Promise<void>;
  
  /** Get computed styles */
  getComputedStyles(): CSSStyleDeclaration;
  
  /** Check accessibility compliance */
  checkA11y(): Promise<AccessibilityReport>;
  
  /** Get performance metrics */
  getPerformanceMetrics(): ButtonPerformanceMetrics;
  
  /** Take screenshot for visual testing */
  screenshot(): Promise<Buffer>;
}

export interface AccessibilityReport {
  /** WCAG 2.1 AA compliance status */
  compliant: boolean;
  
  /** Accessibility violations found */
  violations: AccessibilityViolation[];
  
  /** Warnings that should be addressed */
  warnings: AccessibilityWarning[];
}

export interface AccessibilityViolation {
  /** Violation type */
  type: string;
  
  /** Human-readable description */
  description: string;
  
  /** Severity level */
  severity: 'critical' | 'serious' | 'moderate' | 'minor';
  
  /** Suggested fix */
  fix: string;
}

export interface AccessibilityWarning {
  /** Warning type */
  type: string;
  
  /** Human-readable description */
  description: string;
  
  /** Suggested improvement */
  suggestion: string;
}