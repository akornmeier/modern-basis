# Implementation Plan: Relocate Storybook Stories and Add Framework-Specific Integration

**Branch**: `004-relocate-storybook-stories` | **Date**: 2025-09-29 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-relocate-storybook-stories/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   ✅ Feature spec loaded successfully
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   ✅ Project Type: monorepo with framework packages
   ✅ Structure Decision: Monorepo with packages/ structure
3. Fill the Constitution Check section based on the content of the constitution document.
   ✅ Constitution principles identified
4. Evaluate Constitution Check section below
   ✅ No violations identified - standard Storybook integration
   ✅ Update Progress Tracking: Initial Constitution Check
5. Execute Phase 0 → research.md
   ✅ research.md complete with all decisions documented
6. Execute Phase 1 → contracts, data-model.md, quickstart.md, CLAUDE.md
   ✅ All Phase 1 artifacts generated
7. Re-evaluate Constitution Check section
   ✅ Post-design check: No new violations
8. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
   ✅ Task planning approach documented
9. STOP - Ready for /tasks command
   ✅ Planning complete
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
Relocate existing Storybook stories from the centralized `packages/storybook` package to individual packages (components, Angular, Vue) with independent story files that demonstrate framework-specific component implementations. Each package will have its own Storybook configuration with theme addon support. The components package will also provide static build output for deployment as documentation.

## Technical Context
**Language/Version**: TypeScript 5.5+
**Primary Dependencies**:
- Storybook 9.1.8 with web-components-vite adapter
- Lit 3.0+ (components package)
- Angular 20.3+ (@angular/core, @angular/common)
- Vue 3.4+ (composition API)
- @storybook/addon-themes for theme switching

**Storage**: N/A (documentation/development tool)
**Testing**:
- Vitest for unit tests
- @storybook/test-runner for story testing
- Playwright for visual regression tests

**Target Platform**:
- Node.js 20+ development environment
- Modern browsers (Chrome, Firefox, Safari, Edge) for Storybook viewing
- Static HTML/JS output for documentation deployment (components package only)

**Project Type**: Monorepo (pnpm workspace) - maintains packages/ structure
**Performance Goals**:
- Storybook dev server startup <10s
- Story hot reload <2s
- Static build generation <60s (components package)
- Bundle size per story <100KB

**Constraints**:
- Stories maintained independently per package (no automatic synchronization)
- One Storybook instance runs at a time (manual switching)
- Angular/Vue packages: dev-only (no static builds)
- Components package: includes static build capability
- All packages use same theme addon configuration

**Scale/Scope**:
- 2 existing components (button, theme-switcher)
- 3 packages requiring Storybook integration
- ~6 existing story files in packages/storybook/stories/
- Framework-specific story variants for each component

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Design System Compliance
✅ **PASS** - Storybook stories will demonstrate proper use of design tokens and accessibility features
✅ **PASS** - Stories serve as usage documentation for components
✅ **PASS** - No custom styling outside design system (stories use existing components)

### II. Code Quality Standards
✅ **PASS** - Story files follow TypeScript standards with proper typing
✅ **PASS** - Configuration files will be linted and type-checked
✅ **PASS** - No new technical debt introduced (organizational refactoring)

### III. Testing Excellence (NON-NEGOTIABLE)
✅ **PASS** - Stories themselves serve as visual regression tests
✅ **PASS** - @storybook/test-runner provides automated story testing
✅ **PASS** - Existing component test coverage remains unchanged (>80%)
✅ **PASS** - Story testing integrated into CI/CD via existing tools

### IV. User Experience Consistency
✅ **PASS** - Theme addon ensures consistent theme switching across all packages
✅ **PASS** - Stories demonstrate WCAG 2.1 AA compliant component usage
✅ **PASS** - Each framework demonstrates consistent interaction patterns

### V. Performance Requirements
✅ **PASS** - Storybook build optimization maintains <50KB per component story
✅ **PASS** - Static builds use production optimizations
✅ **PASS** - No performance regression to existing components

### Automated Quality Gates
✅ **PASS** - Storybook configurations will be validated via linting
✅ **PASS** - Story syntax validated by Storybook's built-in checks
✅ **PASS** - Existing CI/CD pipeline applies to new story locations

### Documentation Standards
✅ **PASS** - Stories provide usage examples (primary purpose)
✅ **PASS** - Each story includes controls for component props
✅ **PASS** - Theme addon integration documented in stories

**Status**: ✅ All checks passed - No constitutional violations

## Project Structure

### Documentation (this feature)
```
specs/004-relocate-storybook-stories/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)
```
# Monorepo structure (existing)
packages/
├── components/
│   ├── src/
│   │   ├── button/
│   │   ├── theme-switcher/
│   │   └── ...
│   ├── stories/              # NEW: Component stories
│   │   ├── button.stories.ts
│   │   ├── theme-switcher.stories.ts
│   │   └── ...
│   ├── .storybook/           # NEW: Storybook config
│   │   ├── main.ts
│   │   └── preview.ts
│   └── package.json          # Updated with Storybook scripts
│
├── angular/
│   ├── src/
│   │   └── components/
│   ├── stories/              # NEW: Angular-specific stories
│   │   ├── button.stories.ts
│   │   ├── theme-switcher.stories.ts
│   │   └── ...
│   ├── .storybook/           # NEW: Storybook config
│   │   ├── main.ts
│   │   └── preview.ts
│   └── package.json          # Updated with Storybook scripts
│
├── vue/
│   ├── src/
│   │   └── components/
│   ├── stories/              # NEW: Vue-specific stories
│   │   ├── button.stories.ts
│   │   ├── theme-switcher.stories.ts
│   │   └── ...
│   ├── .storybook/           # NEW: Storybook config
│   │   ├── main.ts
│   │   └── preview.ts
│   └── package.json          # Updated with Storybook scripts
│
└── storybook/               # DEPRECATED: Will be removed or repurposed
    ├── stories/             # Stories relocated to individual packages
    └── .storybook/          # Configurations duplicated to packages

tests/
└── visual/                  # Existing visual test infrastructure
```

**Structure Decision**: Maintains existing monorepo with packages/ structure. Adds stories/ and .storybook/ directories to components, angular, and vue packages.

## Phase 0: Outline & Research
*Status: ✅ Complete*

All research complete and documented in `research.md`. Key decisions:

1. **Storybook Multi-Package Configuration**: Independent instances per package with framework-specific renderers
2. **Framework-Specific Story Patterns**: Use @storybook/web-components-vite, @storybook/angular, @storybook/vue3-vite
3. **Theme Addon Integration**: @storybook/addon-themes with DaisyUI theme list
4. **Static Build Configuration**: Components package only, standard Storybook build command
5. **Story Migration Strategy**: Incremental copy-adapt-test-cleanup pattern

**Output**: ✅ research.md complete with all decisions and rationale

## Phase 1: Design & Contracts
*Status: ✅ Complete*

All design artifacts generated:

1. ✅ **data-model.md**: Story structure, configuration interfaces, theme integration schemas
2. ✅ **contracts/**:
   - storybook-main-config.ts (configuration contracts per package)
   - storybook-preview-config.ts (preview and theme addon contracts)
   - package-scripts.ts (npm scripts validation)
3. ✅ **quickstart.md**: Developer workflow guide with commands and templates
4. ✅ **CLAUDE.md**: Updated via update-agent-context.sh script

**Output**: ✅ All Phase 1 artifacts complete

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs
- Storybook configuration setup tasks (per package)
- Story migration tasks (per component, per package)
- Testing and validation tasks
- Cleanup and documentation tasks

**Ordering Strategy**:
1. Setup infrastructure (configurations) first
2. Migrate stories package-by-package (components → angular → vue)
3. Test each package independently before proceeding
4. Clean up old storybook package last
5. Mark [P] for parallelizable per-package configuration

**Estimated Output**:
- ~5 infrastructure setup tasks
- ~12 story migration tasks (2 components × 3 packages × 2 stories each)
- ~5 testing/validation tasks
- ~3 cleanup tasks
- Total: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)
**Phase 4**: Implementation (execute tasks.md following constitutional principles)
**Phase 5**: Validation (run tests, execute quickstart.md, verify all stories work)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

No violations identified. Standard Storybook integration following established patterns.

## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [x] Phase 3: Tasks generated (/tasks command) - 27 tasks in tasks.md
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All research questions answered
- [x] Complexity deviations documented (N/A - no deviations)

---
*Based on Constitution v1.0.0 - See `/memory/constitution.md`*