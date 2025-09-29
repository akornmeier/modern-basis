/**
 * Runtime warnings for HTML attributes that could affect visual appearance
 * Helps developers avoid accidentally overriding design system styles
 */

export interface AttributeWarning {
  attribute: string;
  value: string;
  severity: 'warning' | 'error' | 'info';
  message: string;
  suggestion: string;
  designSystemAlternative?: string;
}

export interface VisualAttributeOptions {
  enableWarnings?: boolean;
  logLevel?: 'silent' | 'warn' | 'error';
  throwOnConflicts?: boolean;
  allowedAttributes?: string[];
}

// HTML attributes that affect visual appearance
const VISUAL_ATTRIBUTES = {
  // Color attributes
  color: {
    severity: 'warning' as const,
    message: 'HTML color attribute can override design system colors',
    suggestion: 'Use component variant prop instead',
    designSystemAlternative: 'variant="primary|secondary|accent|neutral|info|success|warning|error"'
  },
  bgcolor: {
    severity: 'warning' as const,
    message: 'HTML bgcolor attribute can override design system background colors',
    suggestion: 'Use component styling props or CSS classes',
    designSystemAlternative: 'Use DaisyUI bg-* classes or component variant'
  },

  // Layout attributes
  width: {
    severity: 'warning' as const,
    message: 'HTML width attribute can override responsive design',
    suggestion: 'Use CSS classes or component size props',
    designSystemAlternative: 'size="xs|sm|md|lg|xl" or Tailwind w-* classes'
  },
  height: {
    severity: 'warning' as const,
    message: 'HTML height attribute can override responsive design',
    suggestion: 'Use CSS classes or component size props',
    designSystemAlternative: 'size="xs|sm|md|lg|xl" or Tailwind h-* classes'
  },
  size: {
    severity: 'info' as const,
    message: 'HTML size attribute may conflict with component size prop',
    suggestion: 'Ensure this is intentional or use component size prop',
    designSystemAlternative: 'size="xs|sm|md|lg|xl"'
  },

  // Typography attributes
  face: {
    severity: 'warning' as const,
    message: 'HTML face attribute can override design system typography',
    suggestion: 'Use design system font tokens',
    designSystemAlternative: 'Use DaisyUI text-* classes or component typography props'
  },

  // Spacing attributes
  margin: {
    severity: 'warning' as const,
    message: 'HTML margin attribute can override design system spacing',
    suggestion: 'Use Tailwind margin classes',
    designSystemAlternative: 'Use m-*, mx-*, my-*, mt-*, mr-*, mb-*, ml-* classes'
  },
  padding: {
    severity: 'warning' as const,
    message: 'HTML padding attribute can override design system spacing',
    suggestion: 'Use Tailwind padding classes',
    designSystemAlternative: 'Use p-*, px-*, py-*, pt-*, pr-*, pb-*, pl-* classes'
  },

  // Border attributes
  border: {
    severity: 'warning' as const,
    message: 'HTML border attribute can override design system borders',
    suggestion: 'Use DaisyUI border classes',
    designSystemAlternative: 'Use border-*, border-primary, border-secondary classes'
  },

  // Alignment attributes
  align: {
    severity: 'warning' as const,
    message: 'HTML align attribute is deprecated and can override flexbox/grid layouts',
    suggestion: 'Use CSS flexbox or grid classes',
    designSystemAlternative: 'Use text-left, text-center, text-right, or flex justify-* classes'
  },
  valign: {
    severity: 'warning' as const,
    message: 'HTML valign attribute is deprecated and can override flexbox/grid layouts',
    suggestion: 'Use CSS flexbox or grid classes',
    designSystemAlternative: 'Use flex items-* classes'
  }
};

// CSS style properties that commonly conflict with design systems
const VISUAL_STYLE_PROPERTIES = [
  'color', 'background-color', 'background', 'font-family', 'font-size', 'font-weight',
  'margin', 'padding', 'border', 'border-radius', 'width', 'height', 'display',
  'position', 'top', 'right', 'bottom', 'left', 'z-index', 'text-align'
];

/**
 * Check HTML attributes for potential design system conflicts
 */
export function validateHTMLAttributes(
  element: Record<string, any>,
  options: VisualAttributeOptions = {}
): AttributeWarning[] {
  const {
    enableWarnings = true,
    allowedAttributes = []
  } = options;

  if (!enableWarnings) return [];

  const warnings: AttributeWarning[] = [];

  // Check for visual HTML attributes
  Object.entries(element).forEach(([attr, value]) => {
    if (allowedAttributes.includes(attr)) return;

    const attrLower = attr.toLowerCase();
    const visualAttr = VISUAL_ATTRIBUTES[attrLower as keyof typeof VISUAL_ATTRIBUTES];

    if (visualAttr && value !== undefined && value !== null && value !== '') {
      warnings.push({
        attribute: attr,
        value: String(value),
        severity: visualAttr.severity,
        message: visualAttr.message,
        suggestion: visualAttr.suggestion,
        designSystemAlternative: visualAttr.designSystemAlternative
      });
    }
  });

  // Check for inline styles
  if (element.style && typeof element.style === 'string') {
    const styleWarnings = validateInlineStyles(element.style);
    warnings.push(...styleWarnings);
  }

  return warnings;
}

/**
 * Validate inline CSS styles for design system conflicts
 */
export function validateInlineStyles(styleString: string): AttributeWarning[] {
  const warnings: AttributeWarning[] = [];

  if (!styleString) return warnings;

  // Parse CSS declarations
  const declarations = styleString.split(';')
    .map(decl => decl.trim())
    .filter(decl => decl.length > 0);

  declarations.forEach(declaration => {
    const [property] = declaration.split(':').map(part => part.trim());

    if (property && VISUAL_STYLE_PROPERTIES.includes(property)) {
      warnings.push({
        attribute: 'style',
        value: declaration,
        severity: 'warning',
        message: `Inline style "${property}" can override design system styling`,
        suggestion: 'Use component props or DaisyUI/Tailwind classes instead',
        designSystemAlternative: 'Use design system tokens and component props'
      });
    }
  });

  return warnings;
}

/**
 * Log attribute warnings to console with appropriate styling
 */
export function logAttributeWarnings(
  warnings: AttributeWarning[],
  componentName: string,
  options: VisualAttributeOptions = {}
): void {
  const { logLevel = 'warn' } = options;

  if (logLevel === 'silent' || warnings.length === 0) return;

  const logMethod = logLevel === 'error' ? console.error : console.warn;
  const prefix = logLevel === 'error' ? '🚨' : '⚠️';

  warnings.forEach(warning => {
    const message = [
      `${prefix} Design System Warning in <${componentName}>:`,
      `Attribute "${warning.attribute}=${warning.value}"`,
      `${warning.message}`,
      `💡 ${warning.suggestion}`
    ];

    if (warning.designSystemAlternative) {
      message.push(`🎨 Alternative: ${warning.designSystemAlternative}`);
    }

    logMethod(message.join('\n  '));
  });
}

/**
 * Runtime validator that checks props for visual attribute conflicts
 */
export function createAttributeValidator(options: VisualAttributeOptions = {}) {
  return function validateAttributes<T extends Record<string, any>>(
    props: T,
    componentName: string
  ): T {
    const warnings = validateHTMLAttributes(props, options);

    if (warnings.length > 0) {
      logAttributeWarnings(warnings, componentName, options);

      if (options.throwOnConflicts) {
        const errorMessage = `Design system conflicts detected in ${componentName}: ${
          warnings.map(w => w.attribute).join(', ')
        }`;
        throw new Error(errorMessage);
      }
    }

    return props;
  };
}

/**
 * React-specific hook for attribute validation
 */
export function useAttributeWarnings<T extends Record<string, any>>(
  props: T,
  componentName: string,
  options: VisualAttributeOptions = {}
): T {
  if (typeof window !== 'undefined' && options.enableWarnings !== false) {
    const validator = createAttributeValidator(options);
    return validator(props, componentName);
  }
  return props;
}

/**
 * Development-only attribute checker
 */
export function devOnlyAttributeCheck<T extends Record<string, any>>(
  props: T,
  componentName: string,
  options: VisualAttributeOptions = {}
): T {
  if (process.env.NODE_ENV === 'development') {
    return useAttributeWarnings(props, componentName, options);
  }
  return props;
}