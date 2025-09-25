import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from "@angular/forms";
import { ButtonModule } from "@modern-basis/angular";
import type { ButtonSize, ButtonVariant } from "@modern-basis/components";

@Component({
  selector: "app-root",
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ButtonModule],
  template: `
    <div class="container">
      <!-- Hero Section -->
      <header class="hero">
        <h1>Modern Basis <small>Angular</small></h1>
        <p>
          Modern Basis components with Angular integration and TypeScript
          support
        </p>
        <div class="button-showcase">
          <modern-button
            variant="primary"
            size="lg"
            (buttonClick)="onHeroClick('primary')"
          >
            Get Started
          </modern-button>
          <modern-button
            variant="secondary"
            size="lg"
            (buttonClick)="onHeroClick('secondary')"
          >
            Learn More
          </modern-button>
        </div>
      </header>

      <main>
        <!-- Component Variants -->
        <section class="section">
          <h2>Angular Integration</h2>
          <div class="demo-grid">
            <div class="demo-card">
              <h3>Property Binding</h3>
              <p>Native Angular property binding with TypeScript support</p>
              <div class="controls" style="margin-bottom: 1rem;">
                <label>
                  Variant:
                  <select
                    [(ngModel)]="selectedVariant"
                    style="margin-left: 0.5rem;"
                  >
                    <option *ngFor="let variant of variants" [value]="variant">
                      {{ variant }}
                    </option>
                  </select>
                </label>
                <label style="margin-left: 1rem;">
                  Size:
                  <select
                    [(ngModel)]="selectedSize"
                    style="margin-left: 0.5rem;"
                  >
                    <option *ngFor="let size of sizes" [value]="size">
                      {{ size }}
                    </option>
                  </select>
                </label>
              </div>
              <modern-button
                [variant]="selectedVariant"
                [size]="selectedSize"
                [disabled]="isDisabled"
                [loading]="isLoading"
                (buttonClick)="onDemoClick()"
              >
                {{ buttonText }}
              </modern-button>
              <div class="code-sample">
                &lt;modern-button [variant]="selectedVariant"
                [size]="selectedSize" [disabled]="isDisabled"
                [loading]="isLoading" (buttonClick)="onDemoClick()"&gt;
                {{ buttonText }}
                &lt;/modern-button&gt;
              </div>
            </div>

            <div class="demo-card">
              <h3>State Management</h3>
              <p>Control button states with Angular reactive patterns</p>
              <div class="controls" style="margin-bottom: 1rem;">
                <label>
                  <input type="checkbox" [(ngModel)]="isDisabled" /> Disabled
                </label>
                <label style="margin-left: 1rem;">
                  <input type="checkbox" [(ngModel)]="isLoading" /> Loading
                </label>
              </div>
              <modern-button
                variant="accent"
                [disabled]="isDisabled"
                [loading]="isLoading"
                (buttonClick)="toggleStates()"
              >
                State Demo
              </modern-button>
              <div class="code-sample">
                // Component isDisabled = {{ isDisabled }}; isLoading =
                {{ isLoading }}; toggleStates() { this.isLoading = true;
                setTimeout(() => { this.isLoading = false; this.isDisabled =
                !this.isDisabled; }, 2000); }
              </div>
            </div>
          </div>
        </section>

        <!-- Reactive Forms -->
        <section class="section">
          <h2>Reactive Forms Integration</h2>
          <div class="demo-card">
            <h3>Angular Reactive Forms</h3>
            <form
              [formGroup]="demoForm"
              (ngSubmit)="onSubmit()"
              class="form-demo"
            >
              <div class="form-group">
                <label for="name">Name:</label>
                <input
                  id="name"
                  type="text"
                  formControlName="name"
                  [class.error]="
                    demoForm.get('name')?.invalid &&
                    demoForm.get('name')?.touched
                  "
                  class="form-input"
                />
                <div
                  *ngIf="
                    demoForm.get('name')?.invalid &&
                    demoForm.get('name')?.touched
                  "
                  class="error-message"
                >
                  Name is required
                </div>
              </div>

              <div class="form-group">
                <label for="email">Email:</label>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  [class.error]="
                    demoForm.get('email')?.invalid &&
                    demoForm.get('email')?.touched
                  "
                  class="form-input"
                />
                <div
                  *ngIf="
                    demoForm.get('email')?.invalid &&
                    demoForm.get('email')?.touched
                  "
                  class="error-message"
                >
                  <span *ngIf="demoForm.get('email')?.errors?.['required']"
                    >Email is required</span
                  >
                  <span *ngIf="demoForm.get('email')?.errors?.['email']"
                    >Invalid email format</span
                  >
                </div>
              </div>

              <div class="form-actions">
                <modern-button
                  type="reset"
                  variant="ghost"
                  (buttonClick)="onReset()"
                >
                  Reset
                </modern-button>
                <modern-button
                  type="submit"
                  variant="primary"
                  [disabled]="demoForm.invalid"
                  [loading]="isSubmitting"
                >
                  {{ isSubmitting ? "Submitting..." : "Submit" }}
                </modern-button>
              </div>
            </form>

            <div *ngIf="submitMessage" class="success-message">
              {{ submitMessage }}
            </div>

            <div class="code-sample">
              // Reactive Form Setup demoForm = this.fb.group({ name: ['',
              Validators.required], email: ['', [Validators.required,
              Validators.email]] }); onSubmit() { if (this.demoForm.valid) {
              this.isSubmitting = true; // Process form... } }
            </div>
          </div>
        </section>

        <!-- Event Handling -->
        <section class="section">
          <h2>Event Handling</h2>
          <div class="demo-grid">
            <div class="demo-card">
              <h3>Click Events</h3>
              <p>Native Angular event binding with custom event details</p>
              <div class="button-showcase">
                <modern-button
                  variant="primary"
                  (buttonClick)="onEventDemo('primary', $event)"
                >
                  Primary Click
                </modern-button>
                <modern-button
                  variant="secondary"
                  (buttonClick)="onEventDemo('secondary', $event)"
                >
                  Secondary Click
                </modern-button>
              </div>
              <div *ngIf="lastEvent" class="event-info">
                <strong>Last Event:</strong>
                <ul>
                  <li>Button: {{ lastEvent.button }}</li>
                  <li>
                    Timestamp: {{ lastEvent.timestamp | date : "medium" }}
                  </li>
                  <li>Event Type: {{ lastEvent.type }}</li>
                </ul>
              </div>
            </div>

            <div class="demo-card">
              <h3>Focus Events</h3>
              <p>Focus and blur event handling</p>
              <modern-button
                variant="accent"
                (buttonFocus)="onFocus($event)"
                (buttonBlur)="onBlur($event)"
              >
                Focus Me
              </modern-button>
              <div *ngIf="focusState" class="focus-info">
                Focus State: <strong>{{ focusState }}</strong>
              </div>
            </div>
          </div>
        </section>

        <!-- Performance Demo -->
        <section class="section">
          <h2>Performance & Scale</h2>
          <div class="demo-card">
            <h3>Rendering Performance</h3>
            <p>
              {{ buttonCount }} buttons rendered with Angular change detection
            </p>
            <div class="performance-controls">
              <modern-button variant="primary" (buttonClick)="addButtons(10)">
                Add 10 Buttons
              </modern-button>
              <modern-button
                variant="secondary"
                (buttonClick)="removeButtons(10)"
              >
                Remove 10
              </modern-button>
              <modern-button variant="ghost" (buttonClick)="clearButtons()">
                Clear All
              </modern-button>
            </div>
            <div class="performance-demo" *ngIf="performanceButtons.length > 0">
              <modern-button
                *ngFor="let btn of performanceButtons; index as i"
                [variant]="btn.variant"
                [size]="btn.size"
                (buttonClick)="onPerformanceButtonClick(i)"
              >
                Button {{ i + 1 }}
              </modern-button>
            </div>
            <div *ngIf="renderTime" class="performance-info">
              Last render time: {{ renderTime }}ms
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <p>Modern Basis Angular Playground - Showcasing Angular Integration</p>
        <div class="button-showcase">
          <modern-button
            variant="link"
            (buttonClick)="
              openLink('https://github.com/modern-basis/components')
            "
          >
            GitHub
          </modern-button>
          <modern-button
            variant="link"
            (buttonClick)="openLink('http://localhost:6007')"
          >
            Storybook
          </modern-button>
          <modern-button
            variant="link"
            (buttonClick)="openLink('http://localhost:3000')"
          >
            Vanilla Demo
          </modern-button>
        </div>
      </footer>
    </div>
  `,
  styles: [
    `
      .hero {
        text-align: center;
        padding: 4rem 0;
        border-bottom: 1px solid var(--neutral-200, #e5e7eb);
        margin-bottom: 3rem;
      }

      .hero h1 {
        font-size: 3rem;
        margin: 0 0 1rem 0;
        color: var(--primary, #3b82f6);
      }

      .hero h1 small {
        font-size: 1.5rem;
        color: var(--accent, #10b981);
        font-weight: normal;
      }

      .hero p {
        font-size: 1.25rem;
        color: var(--base-content-secondary, #6b7280);
        margin: 0 0 2rem 0;
      }

      .section h2 {
        font-size: 2rem;
        margin-bottom: 1.5rem;
        color: var(--primary, #3b82f6);
      }

      .controls {
        padding: 1rem;
        background: var(--base-50, #f9fafb);
        border-radius: var(--radius-md, 0.375rem);
        margin-bottom: 1rem;
      }

      .controls label {
        display: inline-flex;
        align-items: center;
        font-size: 0.875rem;
      }

      .controls select,
      .controls input {
        padding: 0.25rem;
        border: 1px solid var(--neutral-300, #d1d5db);
        border-radius: var(--radius-sm, 0.25rem);
      }

      .form-demo {
        max-width: 500px;
      }

      .form-group {
        margin-bottom: 1.5rem;
      }

      .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: var(--base-content, #1f2937);
      }

      .form-input {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid var(--neutral-300, #d1d5db);
        border-radius: var(--radius-md, 0.375rem);
        font-size: 1rem;
        transition: border-color 0.2s;
      }

      .form-input:focus {
        outline: none;
        border-color: var(--primary, #3b82f6);
        box-shadow: 0 0 0 3px var(--primary-100, #dbeafe);
      }

      .form-input.error {
        border-color: var(--error, #ef4444);
      }

      .error-message {
        color: var(--error, #ef4444);
        font-size: 0.875rem;
        margin-top: 0.25rem;
      }

      .form-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
      }

      .success-message {
        margin-top: 1rem;
        padding: 1rem;
        background: var(--success, #10b981);
        color: white;
        border-radius: var(--radius-md, 0.375rem);
      }

      .event-info,
      .focus-info {
        margin-top: 1rem;
        padding: 1rem;
        background: var(--base-50, #f9fafb);
        border-radius: var(--radius-md, 0.375rem);
        font-size: 0.875rem;
      }

      .event-info ul {
        margin: 0.5rem 0 0 0;
        padding-left: 1.5rem;
      }

      .performance-controls {
        margin: 1rem 0;
      }

      .performance-demo {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin: 1rem 0;
        max-height: 300px;
        overflow-y: auto;
        padding: 1rem;
        border: 1px solid var(--neutral-200, #e5e7eb);
        border-radius: var(--radius-md, 0.375rem);
      }

      .performance-info {
        margin-top: 1rem;
        font-size: 0.875rem;
        color: var(--base-content-secondary, #6b7280);
      }

      .footer {
        text-align: center;
        padding: 3rem 0;
        border-top: 1px solid var(--neutral-200, #e5e7eb);
        margin-top: 4rem;
        color: var(--base-content-secondary, #6b7280);
      }
    `,
  ],
})
export class AppComponent {
  // Component state
  selectedVariant: ButtonVariant = "primary";
  selectedSize: ButtonSize = "md";
  buttonText = "Demo Button";
  isDisabled = false;
  isLoading = false;
  isSubmitting = false;
  submitMessage = "";
  focusState = "";
  lastEvent: any = null;
  buttonCount = 0;
  renderTime = 0;

  // Available options
  variants: ButtonVariant[] = [
    "primary",
    "secondary",
    "accent",
    "neutral",
    "ghost",
    "link",
  ];
  sizes: ButtonSize[] = ["xs", "sm", "md", "lg", "xl"];

  // Performance demo
  performanceButtons: Array<{ variant: ButtonVariant; size: ButtonSize }> = [];

  // Reactive form
  demoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.demoForm = this.fb.group({
      name: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
    });
  }

  onHeroClick(variant: string) {
    console.log(`Hero button clicked: ${variant}`);
  }

  onDemoClick() {
    this.isLoading = true;
    this.buttonText = "Loading...";

    setTimeout(() => {
      this.isLoading = false;
      this.buttonText = "Success!";

      setTimeout(() => {
        this.buttonText = "Demo Button";
      }, 2000);
    }, 2000);
  }

  toggleStates() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      this.isDisabled = !this.isDisabled;
    }, 2000);
  }

  onSubmit() {
    if (this.demoForm.valid) {
      this.isSubmitting = true;
      this.submitMessage = "";

      const formValue = this.demoForm.value;

      setTimeout(() => {
        this.isSubmitting = false;
        this.submitMessage = `Form submitted successfully! Name: ${formValue.name}, Email: ${formValue.email}`;

        setTimeout(() => {
          this.submitMessage = "";
          this.demoForm.reset();
        }, 5000);
      }, 2000);
    }
  }

  onReset() {
    this.demoForm.reset();
    this.submitMessage = "";
  }

  onEventDemo(button: string, event: any) {
    this.lastEvent = {
      button,
      timestamp: new Date(),
      type: event.type || "click",
      target: event.target?.tagName,
    };
  }

  onFocus(event: any) {
    this.focusState = "Focused";
  }

  onBlur(event: any) {
    this.focusState = "Blurred";
  }

  addButtons(count: number) {
    const startTime = performance.now();

    for (let i = 0; i < count; i++) {
      this.performanceButtons.push({
        variant:
          this.variants[Math.floor(Math.random() * this.variants.length)],
        size: this.sizes[Math.floor(Math.random() * this.sizes.length)],
      });
    }

    this.buttonCount = this.performanceButtons.length;

    // Measure render time after change detection
    setTimeout(() => {
      this.renderTime = Math.round(performance.now() - startTime);
    });
  }

  removeButtons(count: number) {
    const startTime = performance.now();
    this.performanceButtons.splice(-count, count);
    this.buttonCount = this.performanceButtons.length;

    setTimeout(() => {
      this.renderTime = Math.round(performance.now() - startTime);
    });
  }

  clearButtons() {
    const startTime = performance.now();
    this.performanceButtons = [];
    this.buttonCount = 0;

    setTimeout(() => {
      this.renderTime = Math.round(performance.now() - startTime);
    });
  }

  onPerformanceButtonClick(index: number) {
    console.log(`Performance button ${index + 1} clicked`);
  }

  openLink(url: string) {
    window.open(url, "_blank");
  }
}
