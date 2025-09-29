# Theme Switcher Component - Technical Research

**Date**: 2025-09-26
**Feature**: Theme Switcher Component for Modern Basis Design System

## Executive Summary

Research focused on implementing a theme switcher component that integrates with DaisyUI theming infrastructure, provides excellent UX for theme selection, and maintains accessibility standards. The component will be built as a Lit web component following patterns from the theme-change package.

## Key Decisions

### 1. Component Architecture
**Decision**: Lit 3+ Web Component with custom element registration
**Rationale**:
- Aligns with Modern Basis existing component architecture
- Framework-agnostic, works across Angular, Vue, React
- Lightweight and performant
- Strong TypeScript support
**Alternatives Considered**:
- React component only - Rejected: Not framework-agnostic
- Vanilla JavaScript - Rejected: Lacks component lifecycle management
- Stencil - Rejected: Additional tooling complexity

### 2. Theme Switching Mechanism
**Decision**: Set `data-theme` attribute on `<html>` element
**Rationale**:
- Standard DaisyUI approach
- CSS custom properties cascade naturally
- No JavaScript re-rendering required
- Instant theme application
**Alternatives Considered**:
- Class-based switching - Rejected: More complex, less performant
- CSS-in-JS - Rejected: Requires runtime overhead
- Multiple stylesheets - Rejected: Increases bundle size

### 3. Theme Persistence
**Decision**: localStorage with fallback to sessionStorage
**Rationale**:
- Persists across browser sessions
- Simple API, widely supported
- No server-side infrastructure needed
- Graceful fallback if localStorage disabled
**Alternatives Considered**:
- Cookies - Rejected: Unnecessary for client-side preference
- IndexedDB - Rejected: Overkill for simple key-value storage
- Server-side storage - Rejected: Adds unnecessary complexity

### 4. UI Pattern
**Decision**: Dropdown selector with preview indicators
**Rationale**:
- Compact, doesn't dominate UI
- Clear current selection visibility
- Accommodates future theme additions
- Familiar pattern to users
**Implementation Details**:
- Use `<select>` element for accessibility
- Custom styling with DaisyUI classes
- Preview color swatches for each theme option
**Alternatives Considered**:
- Toggle buttons - Rejected: Doesn't scale well beyond 3 themes
- Modal selector - Rejected: Too heavyweight for simple selection
- Segmented control - Rejected: Takes more space, less flexible

### 5. System Preference Integration
**Decision**: Respect `prefers-color-scheme` when no explicit selection
**Rationale**:
- Better initial user experience
- Follows OS-level preferences
- Progressive enhancement approach
- Fallback chain: saved → system → default
**Implementation**:
```typescript
const getInitialTheme = () => {
  // 1. Check localStorage
  const saved = localStorage.getItem('theme');
  if (saved) return saved;

  // 2. Check system preference
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'modern-dark';
  }

  // 3. Default to light
  return 'modern-light';
};
```

## Best Practices Research

### Accessibility Requirements (WCAG 2.1 AA)
1. **Keyboard Navigation**
   - Full keyboard accessibility (Tab, Enter, Arrow keys)
   - Focus visible indicators
   - Proper ARIA labels

2. **Screen Reader Support**
   - Descriptive labels for each theme option
   - Announce theme changes
   - Current theme indication

3. **Color Contrast**
   - Selector itself must meet contrast requirements
   - Icons/indicators must be perceivable

### Performance Considerations
1. **Bundle Size**
   - Target: <10KB minified + gzipped
   - Tree-shakeable exports
   - No large dependencies

2. **Runtime Performance**
   - Theme switch: <50ms
   - No layout thrashing
   - Minimal repaints

3. **Loading Strategy**
   - Lazy-loadable component
   - Non-blocking initialization
   - Progressive enhancement

### theme-change Package Analysis
**Repository**: https://github.com/saadeghi/theme-change
**Key Features**:
- Vanilla JavaScript, 2.3KB minified
- Auto-detects theme on load
- Saves to localStorage
- Handles system preferences

**Patterns to Adopt**:
```javascript
// Theme initialization
const theme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", theme);

// Theme change handler
const handleThemeChange = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
};
```

**Improvements for Our Implementation**:
- TypeScript types for theme names
- Custom events for theme changes
- Integration with Modern Basis theme definitions
- Enhanced accessibility features

## Integration Points

### Modern Basis Tokens
```typescript
import { MODERN_BASIS_THEMES } from '@modern-basis/tokens';

type ThemeName = 'modern-light' | 'modern-dark' | 'modern-high-contrast';

const availableThemes = [
  { value: 'modern-light', label: 'Light', icon: '☀️' },
  { value: 'modern-dark', label: 'Dark', icon: '🌙' },
  { value: 'modern-high-contrast', label: 'High Contrast', icon: '⚫' }
];
```

### DaisyUI Integration
- Component uses DaisyUI utility classes
- Respects DaisyUI theme CSS variables
- Compatible with all DaisyUI components

### Storybook Integration
- Provide story with all theme states
- Interactive controls for testing
- Accessibility audit in story
- Usage examples and documentation

## Security Considerations

1. **XSS Prevention**
   - Sanitize theme names before setting attributes
   - Validate against allowed theme list
   - No innerHTML usage

2. **Storage Security**
   - Only store theme identifier, no user data
   - Handle storage quota exceeded gracefully
   - Clear storage on explicit user action only

## Testing Strategy

### Unit Tests (Vitest)
- Theme initialization logic
- Storage operations
- Event handling
- Accessibility attributes

### Integration Tests (Playwright)
- Theme switching flow
- Persistence across page loads
- System preference detection
- Keyboard navigation

### Visual Regression Tests
- Each theme state appearance
- Hover/focus states
- Different viewport sizes

## Implementation Checklist

- [ ] Create Lit component with TypeScript
- [ ] Implement theme switching logic
- [ ] Add localStorage persistence
- [ ] Integrate system preference detection
- [ ] Create accessible dropdown UI
- [ ] Add keyboard navigation
- [ ] Write comprehensive tests
- [ ] Create Storybook documentation
- [ ] Performance optimization
- [ ] Security hardening

## References

1. [DaisyUI Themes Documentation](https://daisyui.com/docs/themes/)
2. [theme-change Package](https://github.com/saadeghi/theme-change)
3. [Lit Web Components](https://lit.dev/)
4. [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
5. [prefers-color-scheme MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)

## Conclusion

The theme switcher component will be implemented as a Lit web component that seamlessly integrates with Modern Basis and DaisyUI theming systems. By following established patterns from theme-change and adhering to accessibility standards, we'll deliver a robust, performant, and user-friendly theme switching solution.