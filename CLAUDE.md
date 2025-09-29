# modern-basis Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-09-24

## Active Technologies
- TypeScript 5.x, Node.js 20+ + pnpm (latest), Turborepo (latest), tsdown (latest), Vite (latest), Vitest (latest), Storybook (latest), Angular 18+, Vue 3+ (001-build-a-monorepo)
- TypeScript 5.x, Angular 18+ + @angular/core, @angular/common, tsdown (002-our-design-system)
- N/A - Angular library package (002-our-design-system)
- TypeScript 5.8 + Zod schema validation for DaisyUI-inspired design system components with runtime attribute warnings (002-compliance-design-systems)
- Component schemas exported from packages/components providing single source of truth for prop validation across frameworks (002-compliance-design-systems)
- TypeScript 5.x, Lit 3+ + Lit 3+, DaisyUI 5.1.25, Modern Basis tokens, theme-change (reference implementation) (003-create-a-theme)
- localStorage for theme persistence (003-create-a-theme)
- TypeScript 5.5+ (004-relocate-storybook-stories)
- N/A (documentation/development tool) (004-relocate-storybook-stories)

## Project Structure
```
backend/
frontend/
tests/
```

## Commands
npm test [ONLY COMMANDS FOR ACTIVE TECHNOLOGIES][ONLY COMMANDS FOR ACTIVE TECHNOLOGIES] npm run lint

## Code Style
TypeScript 5.x, Node.js 20+: Follow standard conventions

## Recent Changes
- 004-relocate-storybook-stories: Added TypeScript 5.5+
- 003-create-a-theme: Added TypeScript 5.x, Lit 3+ + Lit 3+, DaisyUI 4.12.10, Modern Basis tokens, theme-change (reference implementation)
- 002-compliance-design-systems: Simplified to DaisyUI-inspired prop-based validation with schemas in components package, runtime visual attribute warnings

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
