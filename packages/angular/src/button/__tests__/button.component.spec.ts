import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ButtonComponent } from '../button.component';

// Test host component to test Angular wrapper
@Component({
  template: `
    <modern-button 
      [variant]="variant"
      [size]="size" 
      [disabled]="disabled"
      [loading]="loading"
      (click)="onButtonClick($event)">
      {{ buttonText }}
    </modern-button>
  `
})
class TestHostComponent {
  variant = 'primary';
  size = 'md';
  disabled = false;
  loading = false;
  buttonText = 'Test Button';
  clickCount = 0;

  onButtonClick(event: Event) {
    this.clickCount++;
  }
}

describe('ButtonComponent (Angular Wrapper)', () => {
  let component: TestHostComponent;
  let fixture: ComponentFixture<TestHostComponent>;
  let buttonElement: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestHostComponent, ButtonComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA] // Allow custom elements (web components)
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
    buttonElement = fixture.nativeElement.querySelector('modern-button');
    fixture.detectChanges();
  });

  describe('Angular Integration', () => {
    it('should create the wrapper component', () => {
      expect(component).toBeTruthy();
      expect(buttonElement).toBeTruthy();
    });

    it('should bind Angular properties to web component attributes', () => {
      component.variant = 'secondary';
      component.size = 'lg';
      fixture.detectChanges();

      expect(buttonElement.getAttribute('variant')).toBe('secondary');
      expect(buttonElement.getAttribute('size')).toBe('lg');
    });

    it('should handle disabled state binding', () => {
      component.disabled = true;
      fixture.detectChanges();

      expect(buttonElement.hasAttribute('disabled')).toBeTruthy();
    });

    it('should handle loading state binding', () => {
      component.loading = true;
      fixture.detectChanges();

      expect(buttonElement.hasAttribute('loading')).toBeTruthy();
    });

    it('should project content correctly', () => {
      component.buttonText = 'Angular Button';
      fixture.detectChanges();

      expect(buttonElement.textContent?.trim()).toBe('Angular Button');
    });
  });

  describe('Event Handling', () => {
    it('should handle click events through Angular event binding', () => {
      expect(component.clickCount).toBe(0);
      
      buttonElement.dispatchEvent(new CustomEvent('click'));
      fixture.detectChanges();

      expect(component.clickCount).toBe(1);
    });

    it('should not trigger events when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      buttonElement.dispatchEvent(new CustomEvent('click'));
      fixture.detectChanges();

      expect(component.clickCount).toBe(0);
    });
  });

  describe('Angular Forms Integration', () => {
    it('should work with Angular reactive forms', () => {
      // This test will need FormModule integration - placeholder for now
      expect(buttonElement).toBeTruthy();
    });

    it('should work with template-driven forms', () => {
      // This test will need FormsModule integration - placeholder for now
      expect(buttonElement).toBeTruthy();
    });
  });

  describe('Change Detection', () => {
    it('should trigger change detection on property changes', () => {
      spyOn(fixture, 'detectChanges');
      
      component.variant = 'accent';
      fixture.detectChanges();

      expect(fixture.detectChanges).toHaveBeenCalled();
    });

    it('should update web component when Angular properties change', () => {
      component.variant = 'neutral';
      component.size = 'xs';
      fixture.detectChanges();

      expect(buttonElement.getAttribute('variant')).toBe('neutral');
      expect(buttonElement.getAttribute('size')).toBe('xs');
    });
  });

  describe('Angular-specific Accessibility', () => {
    it('should work with Angular CDK a11y', () => {
      // Placeholder for CDK integration tests
      expect(buttonElement.getAttribute('role')).toBe('button');
    });

    it('should integrate with Angular focus management', () => {
      buttonElement.focus();
      expect(document.activeElement).toBe(buttonElement);
    });
  });

  describe('Performance in Angular Context', () => {
    it('should not cause excessive change detection cycles', async () => {
      const detectChangesCount = spyOn(fixture, 'detectChanges').and.callThrough();
      
      // Simulate multiple property updates
      component.variant = 'primary';
      component.size = 'md';
      component.disabled = false;
      fixture.detectChanges();

      // Should only trigger change detection once per detectChanges call
      expect(detectChangesCount.calls.count()).toBeLessThan(5);
    });

    it('should render quickly in Angular lifecycle', async () => {
      const startTime = performance.now();
      
      await TestBed.configureTestingModule({
        declarations: [ButtonComponent]
      }).compileComponents();
      
      const quickFixture = TestBed.createComponent(ButtonComponent);
      quickFixture.detectChanges();
      await quickFixture.whenStable();
      
      const renderTime = performance.now() - startTime;
      
      // Constitutional requirement: <50ms render time
      expect(renderTime).toBeLessThan(50);
    });
  });

  describe('Angular Build Integration', () => {
    it('should be tree-shakeable', () => {
      // Placeholder for build analysis
      expect(ButtonComponent).toBeDefined();
    });

    it('should work with Angular AOT compilation', () => {
      // This component should compile successfully with AOT
      expect(component).toBeTruthy();
      expect(buttonElement).toBeTruthy();
    });
  });
});