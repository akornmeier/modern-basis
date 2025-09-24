/**
 * Animation Tokens
 * Consistent timing, easing, and duration values for animations and transitions
 */

import type { AnimationTokens } from './types';

// Default animation tokens
export const animationTokens: AnimationTokens = {
  // Transition durations
  'transition-fast': '150ms',
  'transition-normal': '300ms', 
  'transition-slow': '500ms',
  
  // Easing functions
  'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
  'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
  'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
};

// Extended animation scale
export const animationScale = {
  // Durations
  duration: {
    none: '0ms',
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '750ms',
    slowest: '1000ms',
  },
  
  // Easing functions (extended)
  easing: {
    linear: 'linear',
    'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
    'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
    'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
    'ease-in-back': 'cubic-bezier(0.36, 0, 0.66, -0.56)',
    'ease-out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    'ease-in-out-back': 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
    'ease-in-circ': 'cubic-bezier(0.55, 0, 1, 0.45)',
    'ease-out-circ': 'cubic-bezier(0, 0.55, 0.45, 1)',
    'ease-in-out-circ': 'cubic-bezier(0.85, 0, 0.15, 1)',
  },
  
  // Delays
  delay: {
    none: '0ms',
    short: '75ms',
    normal: '150ms',
    long: '300ms',
  },
};

// Component animation presets
export const componentAnimations = {
  // Button animations
  button: {
    hover: {
      duration: animationTokens['transition-fast'],
      easing: animationTokens['ease-out'],
      properties: ['background-color', 'border-color', 'color', 'box-shadow'],
    },
    active: {
      duration: '100ms',
      easing: animationTokens['ease-in'],
      properties: ['transform'],
    },
    focus: {
      duration: animationTokens['transition-fast'],
      easing: animationTokens['ease-out'],
      properties: ['box-shadow', 'outline'],
    },
  },
  
  // Input field animations
  input: {
    focus: {
      duration: animationTokens['transition-normal'],
      easing: animationTokens['ease-out'],
      properties: ['border-color', 'box-shadow'],
    },
    error: {
      duration: animationTokens['transition-fast'],
      easing: animationTokens['ease-out'],
      properties: ['border-color'],
    },
  },
  
  // Modal animations
  modal: {
    enter: {
      duration: animationTokens['transition-normal'],
      easing: animationScale.easing['ease-out-back'],
      properties: ['opacity', 'transform'],
    },
    exit: {
      duration: animationTokens['transition-fast'],
      easing: animationTokens['ease-in'],
      properties: ['opacity', 'transform'],
    },
  },
  
  // Tooltip animations
  tooltip: {
    show: {
      duration: animationTokens['transition-fast'],
      easing: animationTokens['ease-out'],
      properties: ['opacity', 'transform'],
      delay: animationScale.delay.long,
    },
    hide: {
      duration: '100ms',
      easing: animationTokens['ease-in'],
      properties: ['opacity'],
      delay: animationScale.delay.none,
    },
  },
  
  // Dropdown animations
  dropdown: {
    open: {
      duration: animationTokens['transition-normal'],
      easing: animationTokens['ease-out'],
      properties: ['opacity', 'transform'],
    },
    close: {
      duration: animationTokens['transition-fast'],
      easing: animationTokens['ease-in'],
      properties: ['opacity', 'transform'],
    },
  },
  
  // Loading animations
  loading: {
    spin: {
      duration: '1000ms',
      easing: 'linear',
      iteration: 'infinite',
      properties: ['transform'],
    },
    pulse: {
      duration: '2000ms',
      easing: animationTokens['ease-in-out'],
      iteration: 'infinite',
      properties: ['opacity'],
    },
  },
};

// Reduced motion preferences
export const reducedMotionAnimations = {
  // Respect user preferences for reduced motion
  duration: {
    fast: '1ms',
    normal: '1ms',
    slow: '1ms',
  },
  easing: {
    all: 'linear',
  },
};

// Utility functions
export function getComponentAnimation(
  component: keyof typeof componentAnimations,
  variant: string
) {
  const componentAnimationMap = componentAnimations[component];
  return componentAnimationMap[variant as keyof typeof componentAnimationMap];
}

// Generate CSS transition string
export function createTransition(
  properties: string[],
  duration: string = animationTokens['transition-normal'],
  easing: string = animationTokens['ease-in-out'],
  delay: string = '0ms'
): string {
  return properties
    .map(prop => `${prop} ${duration} ${easing} ${delay}`)
    .join(', ');
}

// Generate keyframe animations
export const keyframes = {
  // Fade in/out
  fadeIn: `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `,
  fadeOut: `
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `,
  
  // Scale animations
  scaleIn: `
    @keyframes scaleIn {
      from { 
        opacity: 0;
        transform: scale(0.95);
      }
      to { 
        opacity: 1;
        transform: scale(1);
      }
    }
  `,
  scaleOut: `
    @keyframes scaleOut {
      from { 
        opacity: 1;
        transform: scale(1);
      }
      to { 
        opacity: 0;
        transform: scale(0.95);
      }
    }
  `,
  
  // Slide animations
  slideDown: `
    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  slideUp: `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  
  // Loading animations
  spin: `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `,
  pulse: `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `,
};

// Media query for reduced motion
export const reducedMotionQuery = '@media (prefers-reduced-motion: reduce)';

// Generate animation utilities
export function generateAnimationUtilities(): Record<string, string> {
  const utilities: Record<string, string> = {};
  
  // Duration utilities
  Object.entries(animationScale.duration).forEach(([key, value]) => {
    utilities[`duration-${key}`] = `transition-duration: ${value};`;
  });
  
  // Easing utilities
  Object.entries(animationScale.easing).forEach(([key, value]) => {
    utilities[`ease-${key}`] = `transition-timing-function: ${value};`;
  });
  
  // Delay utilities
  Object.entries(animationScale.delay).forEach(([key, value]) => {
    utilities[`delay-${key}`] = `transition-delay: ${value};`;
  });
  
  return utilities;
}