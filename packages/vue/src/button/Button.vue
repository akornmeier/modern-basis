<template>
  <modern-button
    :variant="variant"
    :size="size"
    :disabled="disabled"
    :loading="loading"
    :type="type"
    :aria-label="ariaLabel"
    @click="handleClick"
    @focus="handleFocus"
    @blur="handleBlur"
  >
    <slot></slot>
  </modern-button>
</template>

<script setup lang="ts">
import type { ButtonVariant, ButtonSize } from '@modern-basis/components';

interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

interface Emits {
  click: [event: Event];
  focus: [event: Event];
  blur: [event: Event];
}

// Props with defaults
const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  type: 'button'
});

// Emits
const emit = defineEmits<Emits>();

// Event handlers
const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};

const handleFocus = (event: Event) => {
  emit('focus', event);
};

const handleBlur = (event: Event) => {
  emit('blur', event);
};
</script>

<style scoped>
/* Vue-specific styles if needed */
/* The web component handles all styling through design tokens */
</style>