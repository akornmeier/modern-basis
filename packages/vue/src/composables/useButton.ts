import { computed, type Ref } from 'vue';
import type { ButtonVariant, ButtonSize } from '@modern-basis/components';

/**
 * Vue composable for button component logic
 * Provides reactive state management and computed properties
 */
export interface UseButtonOptions {
  variant?: Ref<ButtonVariant> | ButtonVariant;
  size?: Ref<ButtonSize> | ButtonSize;
  disabled?: Ref<boolean> | boolean;
  loading?: Ref<boolean> | boolean;
}

export interface UseButtonReturn {
  isInteractive: Ref<boolean>;
  buttonClass: Ref<string>;
  ariaAttributes: Ref<Record<string, string | boolean>>;
}

export function useButton(options: UseButtonOptions = {}): UseButtonReturn {
  // Normalize options to refs
  const variant = computed(() => 
    typeof options.variant === 'object' && 'value' in options.variant 
      ? options.variant.value 
      : options.variant || 'primary'
  );
  
  const size = computed(() => 
    typeof options.size === 'object' && 'value' in options.size 
      ? options.size.value 
      : options.size || 'md'
  );
  
  const disabled = computed(() => 
    typeof options.disabled === 'object' && 'value' in options.disabled 
      ? options.disabled.value 
      : options.disabled || false
  );
  
  const loading = computed(() => 
    typeof options.loading === 'object' && 'value' in options.loading 
      ? options.loading.value 
      : options.loading || false
  );

  // Computed properties
  const isInteractive = computed(() => !disabled.value && !loading.value);
  
  const buttonClass = computed(() => {
    const classes = ['modern-button'];
    
    if (variant.value) classes.push(`modern-button--${variant.value}`);
    if (size.value) classes.push(`modern-button--${size.value}`);
    if (disabled.value) classes.push('modern-button--disabled');
    if (loading.value) classes.push('modern-button--loading');
    
    return classes.join(' ');
  });
  
  const ariaAttributes = computed(() => ({
    'aria-disabled': disabled.value,
    'aria-busy': loading.value ? 'true' : 'false',
    role: 'button'
  }));

  return {
    isInteractive,
    buttonClass,
    ariaAttributes
  };
}