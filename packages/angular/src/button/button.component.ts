import { Component, Input, Output, EventEmitter, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import type { ButtonVariant, ButtonSize } from '@modern-basis/components';

/**
 * Angular wrapper component for ModernButton web component
 * Provides Angular-specific bindings and integrations
 */
@Component({
  selector: 'mb-button',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <modern-button
      [attr.variant]="variant"
      [attr.size]="size"
      [attr.disabled]="disabled ? '' : null"
      [attr.loading]="loading ? '' : null"
      [attr.type]="type"
      [attr.aria-label]="ariaLabel"
      (click)="onClick($event)"
      (focus)="onFocus($event)"
      (blur)="onBlur($event)">
      <ng-content></ng-content>
    </modern-button>
  `
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() ariaLabel?: string;

  @Output() buttonClick = new EventEmitter<Event>();
  @Output() buttonFocus = new EventEmitter<Event>();
  @Output() buttonBlur = new EventEmitter<Event>();

  onClick(event: Event) {
    if (!this.disabled && !this.loading) {
      this.buttonClick.emit(event);
    }
  }

  onFocus(event: Event) {
    this.buttonFocus.emit(event);
  }

  onBlur(event: Event) {
    this.buttonBlur.emit(event);
  }
}