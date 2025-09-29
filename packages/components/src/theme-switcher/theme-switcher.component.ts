/**
 * Theme Controller Component - Modern Basis abstraction of DaisyUI theme-controller
 * Provides type-safe theme switching with our design system tokens
 * Uses DaisyUI's CSS classes and theme-controller behavior
 */

import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { THEMES, STORAGE_KEY, type ThemeId, type ThemeChangeEvent, type ControllerType } from './types.js';

@customElement('theme-switcher')
export class ThemeSwitcherComponent extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
    }

    .theme-controller-wrapper {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    /* Minimal styling - rely on DaisyUI classes */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* Support for dropdown type */
    .dropdown {
      display: inline-block;
      position: relative;
    }

    .dropdown-content {
      display: none;
      position: absolute;
      z-index: 1000;
    }

    .dropdown.dropdown-open .dropdown-content {
      display: block;
    }
  `;

  @property({ type: String })
  type: ControllerType = 'radio';

  @property({
    attribute: 'available-themes',
    converter: {
      fromAttribute: (value: string | null): ThemeId[] => {
        if (!value) return ['modern-light', 'modern-dark', 'modern-high-contrast'];

        // Try comma-separated format first (most common for HTML attributes)
        if (value.includes(',')) {
          const themes = value.split(',').map(t => t.trim()).filter(Boolean);
          return themes.length > 0 ? themes as ThemeId[] : ['modern-light', 'modern-dark', 'modern-high-contrast'];
        }

        // Try JSON format as fallback
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed) && parsed.length > 0
            ? parsed
            : ['modern-light', 'modern-dark', 'modern-high-contrast'];
        } catch {
          // If it's a single value without comma, return as array
          return [value as ThemeId];
        }
      },
      toAttribute: (value: ThemeId[]): string => {
        return value.join(',');
      }
    }
  })
  availableThemes: ThemeId[] = ['modern-light', 'modern-dark', 'modern-high-contrast'];

  @property({ type: String, attribute: 'default-theme' })
  defaultTheme: ThemeId = 'modern-light';

  @property({ type: Boolean, attribute: 'show-labels' })
  showLabels: boolean = true;

  @property({ type: Boolean, attribute: 'show-icons' })
  showIcons: boolean = true;

  @state()
  private currentTheme: ThemeId = 'modern-light';

  @state()
  private dropdownOpen: boolean = false;

  override connectedCallback(): void {
    super.connectedCallback();

    // Defensive: Force initialize availableThemes before any other logic
    if (!this.availableThemes || !Array.isArray(this.availableThemes) || this.availableThemes.length === 0) {
      this.availableThemes = ['modern-light', 'modern-dark', 'modern-high-contrast'];
    }

    this.initializeTheme();
  }

  private initializeTheme(): void {
    // Double-check availableThemes is valid (defensive programming)
    const themes = this.availableThemes || ['modern-light', 'modern-dark', 'modern-high-contrast'];

    // 1. Check localStorage
    const saved = this.getSavedTheme();
    if (saved && themes.includes(saved)) {
      this.setTheme(saved, 'storage');
      return;
    }

    // 2. Check system preference
    const system = this.getSystemPreference();
    if (system && themes.includes(system)) {
      this.setTheme(system, 'system');
      return;
    }

    // 3. Use default
    this.setTheme(this.defaultTheme, 'system');
  }

  private getSavedTheme(): ThemeId | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved as ThemeId | null;
    } catch {
      return null;
    }
  }

  private getSystemPreference(): ThemeId | null {
    if (typeof window === 'undefined') return null;

    try {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'modern-dark';
      }
      if (window.matchMedia('(prefers-contrast: more)').matches) {
        return 'modern-high-contrast';
      }
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'modern-light';
      }
    } catch {
      // Ignore matchMedia errors
    }

    return null;
  }

  private setTheme(theme: ThemeId, source: 'user' | 'system' | 'storage'): void {
    this.currentTheme = theme;

    // Apply to DOM
    document.documentElement.setAttribute('data-theme', theme);

    // Save to localStorage (only for user selections)
    if (source === 'user') {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors
      }
    }

    // Dispatch event
    const event: ThemeChangeEvent = { theme, source };
    this.dispatchEvent(new CustomEvent('theme-change', {
      detail: event,
      bubbles: true,
      composed: true
    }));

    this.requestUpdate();
  }

  private handleThemeChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.checked || target.value) {
      const theme = target.value as ThemeId;
      this.setTheme(theme, 'user');
    }
  }

  private toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  private renderRadioController() {
    const themes = this.availableThemes || ['modern-light', 'modern-dark', 'modern-high-contrast'];
    const radioName = `theme-controller-${Math.random().toString(36).substring(7)}`;

    return html`
      <div class="theme-controller-wrapper join" role="group" aria-label="Theme selection">
        ${themes.map(theme => {
          const config = THEMES[theme];
          const isChecked = this.currentTheme === theme;

          return html`
            <input
              type="radio"
              name="${radioName}"
              class="theme-controller btn join-item"
              aria-label="${config.ariaLabel || config.label}"
              value="${theme}"
              ?checked=${isChecked}
              @change=${this.handleThemeChange}
            />
            ${this.showLabels || this.showIcons ? html`
              <label class="btn join-item">
                ${this.showIcons && config.icon ? html`<span>${config.icon}</span>` : ''}
                ${this.showLabels ? html`<span>${config.label}</span>` : ''}
                ${isChecked ? html`<span class="sr-only">(current)</span>` : ''}
              </label>
            ` : ''}
          `;
        })}
      </div>
    `;
  }

  private renderCheckboxController() {
    const themes = this.availableThemes || ['modern-light', 'modern-dark'];
    if (themes.length !== 2) {
      console.warn('Checkbox theme controller requires exactly 2 themes. Falling back to radio.');
      return this.renderRadioController();
    }

    const theme1 = themes[0] as ThemeId;
    const theme2 = themes[1] as ThemeId;
    const isTheme2Active = this.currentTheme === theme2;

    return html`
      <label class="swap swap-rotate">
        <input
          type="checkbox"
          class="theme-controller"
          value="${theme2}"
          ?checked=${isTheme2Active}
          @change=${this.handleThemeChange}
        />
        ${this.renderThemeContent(theme1, !isTheme2Active)}
        ${this.renderThemeContent(theme2, isTheme2Active)}
      </label>
    `;
  }

  private renderToggleController() {
    const themes = this.availableThemes || ['modern-light', 'modern-dark'];
    if (themes.length !== 2) {
      console.warn('Toggle theme controller requires exactly 2 themes. Falling back to radio.');
      return this.renderRadioController();
    }

    const theme1 = themes[0] as ThemeId;
    const theme2 = themes[1] as ThemeId;
    const isTheme2Active = this.currentTheme === theme2;

    return html`
      <label class="flex cursor-pointer gap-2">
        ${this.showLabels ? html`<span class="label-text">${THEMES[theme1].label}</span>` : ''}
        <input
          type="checkbox"
          class="theme-controller toggle"
          value="${theme2}"
          ?checked=${isTheme2Active}
          @change=${this.handleThemeChange}
        />
        ${this.showLabels ? html`<span class="label-text">${THEMES[theme2].label}</span>` : ''}
      </label>
    `;
  }

  private renderDropdownController() {
    const themes = this.availableThemes || ['modern-light', 'modern-dark', 'modern-high-contrast'];

    return html`
      <div class="dropdown ${this.dropdownOpen ? 'dropdown-open' : ''}">
        <button
          class="btn m-1"
          @click=${this.toggleDropdown}
          aria-haspopup="true"
          aria-expanded="${this.dropdownOpen}"
        >
          Theme
          ${this.showIcons && THEMES[this.currentTheme].icon ? html`
            <span>${THEMES[this.currentTheme].icon}</span>
          ` : ''}
        </button>
        <ul class="dropdown-content menu bg-base-200 rounded-box z-[1] w-52 p-2 shadow-2xl">
          ${themes.map(theme => {
            const config = THEMES[theme];
            const isActive = this.currentTheme === theme;

            return html`
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  class="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="${config.ariaLabel || config.label}"
                  value="${theme}"
                  ?checked=${isActive}
                  @change=${(e: Event) => {
                    this.handleThemeChange(e);
                    this.dropdownOpen = false;
                  }}
                />
                <span>
                  ${this.showIcons && config.icon ? html`<span>${config.icon}</span>` : ''}
                  ${config.label}
                  ${isActive ? html`<span class="sr-only">(current)</span>` : ''}
                </span>
              </li>
            `;
          })}
        </ul>
      </div>
    `;
  }

  private renderThemeContent(theme: ThemeId, isActive: boolean) {
    const config = THEMES[theme];
    return html`
      <div class="${isActive ? 'swap-on' : 'swap-off'}">
        ${this.showIcons && config.icon ? html`<span>${config.icon}</span>` : ''}
        ${this.showLabels ? html`<span>${config.label}</span>` : ''}
      </div>
    `;
  }

  override render() {
    switch (this.type) {
      case 'checkbox':
        return this.renderCheckboxController();
      case 'toggle':
        return this.renderToggleController();
      case 'dropdown':
        return this.renderDropdownController();
      case 'radio':
      default:
        return this.renderRadioController();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'theme-switcher': ThemeSwitcherComponent;
  }
}