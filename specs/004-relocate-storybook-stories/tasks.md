# Tasks: Relocate Storybook Stories and Add Framework-Specific Integration

**Input**: Design documents from `/specs/004-relocate-storybook-stories/`
**Prerequisites**: plan.md, research.md, data-model.md, contracts/, quickstart.md

## Execution Flow (main)
```
1. Load plan.md from feature directory
   ✅ Extracted: TypeScript 5.5+, Storybook 9.1.8, Lit/Angular/Vue renderers
2. Load optional design documents:
   ✅ data-model.md: Story schemas, config structures
   ✅ contracts/: 3 configuration contract files
   ✅ research.md: 5 key technical decisions
3. Generate tasks by category:
   ✅ Setup: Dependencies, configurations (3 packages × 2 files each)
   ✅ Migration: Story files (2 components × 3 packages)
   ✅ Testing: Manual validation per package
   ✅ Cleanup: Remove old storybook package
4. Apply task rules:
   ✅ Different packages = mark [P] for parallel
   ✅ Same package = sequential
   ✅ Setup before migration before testing
5. Number tasks sequentially (T001-T027)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness:
   ✅ All 3 packages get configurations
   ✅ All 2 components get stories in all 3 packages
   ✅ All packages tested independently
9. Return: SUCCESS (27 tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different packages/files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
**Monorepo structure** (from plan.md):
```
packages/
├── components/        # Web components with Lit
├── angular/          # Angular integration
└── vue/              # Vue integration
```

---

## Phase 3.1: Setup Dependencies

### T001 [P] Install Storybook dependencies in components package
**File**: `packages/components/package.json`
**Action**: Add devDependencies:
- `@storybook/web-components-vite@^9.1.8`
- `@storybook/addon-themes@^9.1.8`
- `@storybook/addon-a11y@^9.1.8`
- `@storybook/addon-docs@^9.1.8`
- `@storybook/test-runner@^0.23.0`
- `storybook@^9.1.8`

**Test**: Run `pnpm install` and verify packages installed

---

### T002 [P] Install Storybook dependencies in angular package
**File**: `packages/angular/package.json`
**Action**: Add devDependencies:
- `@storybook/angular@^9.1.8`
- `@storybook/addon-themes@^9.1.8`
- `@storybook/addon-a11y@^9.1.8`
- `storybook@^9.1.8`

**Test**: Run `pnpm install` and verify packages installed

---

### T003 [P] Install Storybook dependencies in vue package
**File**: `packages/vue/package.json`
**Action**: Add devDependencies:
- `@storybook/vue3-vite@^9.1.8`
- `@storybook/addon-themes@^9.1.8`
- `@storybook/addon-a11y@^9.1.8`
- `storybook@^9.1.8`

**Test**: Run `pnpm install` and verify packages installed

---

## Phase 3.2: Configure Components Package Storybook

### T004 Create Storybook main config for components package
**File**: `packages/components/.storybook/main.ts`
**Action**: Create configuration using contract `contracts/storybook-main-config.ts`:
- Framework: `@storybook/web-components-vite`
- Stories pattern: `../src/**/*.stories.@(js|jsx|mjs|ts|tsx)` (co-located with components)
- Addons: themes, a11y, docs, links
- Enable autodocs: `tag`

**Test**: Validate against contract validation function

---

### T005 Create Storybook preview config for components package
**File**: `packages/components/.storybook/preview.ts`
**Action**: Create configuration using contract `contracts/storybook-preview-config.ts`:
- Import `withThemeByDataAttribute` from `@storybook/addon-themes`
- Configure all 32 DaisyUI themes
- Set default theme: `light`
- Configure parameters: actions, controls, docs

**Test**: Validate against contract validation function

---

### T006 Add Storybook scripts to components package.json
**File**: `packages/components/package.json`
**Action**: Add scripts:
- `storybook`: `storybook dev -p 6006`
- `build-storybook`: `storybook build --output-dir ../../storybook-static`
- `test-storybook`: `test-storybook`

**Test**: Validate against contract in `contracts/package-scripts.ts`

---

## Phase 3.3: Configure Angular Package Storybook

### T007 Create Storybook main config for angular package
**File**: `packages/angular/.storybook/main.ts`
**Action**: Create configuration using contract `contracts/storybook-main-config.ts`:
- Framework: `@storybook/angular` with enableIvy: true
- Stories pattern: `../src/**/*.stories.@(js|jsx|mjs|ts|tsx)` (co-located with components)
- Addons: themes, a11y, docs (no test-runner)
- Enable autodocs: `tag`

**Test**: Validate against contract validation function

---

### T008 Create Storybook preview config for angular package
**File**: `packages/angular/.storybook/preview.ts`
**Action**: Create configuration using contract `contracts/storybook-preview-config.ts`:
- Import `withThemeByDataAttribute` from `@storybook/addon-themes`
- Configure all 32 DaisyUI themes (same as components)
- Set default theme: `light`
- Configure parameters: actions, controls, docs

**Test**: Validate against contract validation function

---

### T009 Add Storybook scripts to angular package.json
**File**: `packages/angular/package.json`
**Action**: Add scripts:
- `storybook`: `storybook dev -p 6006`

**Note**: No build-storybook script (dev only per requirements)
**Test**: Validate against contract in `contracts/package-scripts.ts`

---

## Phase 3.4: Configure Vue Package Storybook

### T010 Create Storybook main config for vue package
**File**: `packages/vue/.storybook/main.ts`
**Action**: Create configuration using contract `contracts/storybook-main-config.ts`:
- Framework: `@storybook/vue3-vite`
- Stories pattern: `../src/**/*.stories.@(js|jsx|mjs|ts|tsx)` (co-located with components)
- Addons: themes, a11y, docs (no test-runner)
- Enable autodocs: `tag`

**Test**: Validate against contract validation function

---

### T011 Create Storybook preview config for vue package
**File**: `packages/vue/.storybook/preview.ts`
**Action**: Create configuration using contract `contracts/storybook-preview-config.ts`:
- Import `withThemeByDataAttribute` from `@storybook/addon-themes`
- Configure all 32 DaisyUI themes (same as components)
- Set default theme: `light`
- Configure parameters: actions, controls, docs

**Test**: Validate against contract validation function

---

### T012 Add Storybook scripts to vue package.json
**File**: `packages/vue/package.json`
**Action**: Add scripts:
- `storybook`: `storybook dev -p 6006`

**Note**: No build-storybook script (dev only per requirements)
**Test**: Validate against contract in `contracts/package-scripts.ts`

---

## Phase 3.5: Migrate Button Component Stories

### T013 Create button stories for components package
**File**: `packages/components/src/button/button.stories.ts`
**Action**: Adapt from `packages/storybook/stories/Button.stories.ts`:
- Use `@storybook/web-components` types
- Use Lit `html` template for render functions
- Import button component: `import '../src/button'`
- Component tag: `mb-button`
- Stories: Primary, Secondary, Disabled, Loading
- Add argTypes for all button props

**Test**: Run `cd packages/components && pnpm storybook`, verify button stories render

---

### T014 Create button stories for angular package
**File**: `packages/angular/src/components/button/button.stories.ts`
**Action**: Create Angular-specific button stories:
- Use `@storybook/angular` types
- Import Angular ButtonComponent
- Stories: Primary, Secondary, Disabled (Angular-specific examples)
- Add argTypes for Angular component inputs
- Demonstrate Angular-specific features (e.g., event binding)

**Test**: Run `cd packages/angular && pnpm storybook`, verify button stories render

---

### T015 Create button stories for vue package
**File**: `packages/vue/src/components/button/button.stories.ts`
**Action**: Create Vue-specific button stories:
- Use `@storybook/vue3` types
- Import Vue ButtonComponent
- Stories: Primary, Secondary, Disabled (Vue-specific examples)
- Add argTypes for Vue component props
- Demonstrate Vue-specific features (e.g., v-model binding)

**Test**: Run `cd packages/vue && pnpm storybook`, verify button stories render

---

## Phase 3.6: Migrate ThemeSwitcher Component Stories

### T016 Create theme-switcher stories for components package
**File**: `packages/components/src/theme-switcher/theme-switcher.stories.ts`
**Action**: Adapt from `packages/storybook/stories/ThemeSwitcher.stories.ts`:
- Use `@storybook/web-components` types
- Use Lit `html` template for render functions
- Import theme-switcher component: `import '../src/theme-switcher'`
- Component tag: `mb-theme-switcher`
- Stories: Default, WithLabel, Compact
- Add argTypes for theme-switcher props

**Test**: Run `cd packages/components && pnpm storybook`, verify theme-switcher stories render and theme switching works

---

### T017 Create theme-switcher stories for angular package
**File**: `packages/angular/src/components/theme-switcher/theme-switcher.stories.ts`
**Action**: Create Angular-specific theme-switcher stories:
- Use `@storybook/angular` types
- Import Angular ThemeSwitcherComponent
- Stories: Default, WithLabel (Angular-specific examples)
- Add argTypes for Angular component inputs
- Verify theme switching works via Storybook addon

**Test**: Run `cd packages/angular && pnpm storybook`, verify theme-switcher stories and theme switching

---

### T018 Create theme-switcher stories for vue package
**File**: `packages/vue/src/components/theme-switcher/theme-switcher.stories.ts`
**Action**: Create Vue-specific theme-switcher stories:
- Use `@storybook/vue3` types
- Import Vue ThemeSwitcherComponent
- Stories: Default, WithLabel (Vue-specific examples)
- Add argTypes for Vue component props
- Verify theme switching works via Storybook addon

**Test**: Run `cd packages/vue && pnpm storybook`, verify theme-switcher stories and theme switching

---

## Phase 3.7: Testing and Validation

### T019 Test components package Storybook
**Action**: Manual testing checklist:
1. Navigate to `packages/components`
2. Run `pnpm storybook`
3. Verify server starts on http://localhost:6006
4. Check all button stories render correctly
5. Check all theme-switcher stories render correctly
6. Test theme switching via toolbar addon
7. Verify all 32 DaisyUI themes work
8. Test controls for each component
9. Check accessibility panel shows no violations
10. Stop server with Ctrl+C

**Success Criteria**: All stories render, theme switching works, no console errors

---

### T020 Test angular package Storybook
**Action**: Manual testing checklist:
1. Navigate to `packages/angular`
2. Run `pnpm storybook`
3. Verify server starts on http://localhost:6006
4. Check all button stories render with Angular components
5. Check all theme-switcher stories render with Angular components
6. Test theme switching via toolbar addon
7. Verify Angular-specific features work
8. Test controls for each component
9. Check accessibility panel shows no violations
10. Stop server with Ctrl+C

**Success Criteria**: All Angular stories render, theme switching works, no console errors

---

### T021 Test vue package Storybook
**Action**: Manual testing checklist:
1. Navigate to `packages/vue`
2. Run `pnpm storybook`
3. Verify server starts on http://localhost:6006
4. Check all button stories render with Vue components
5. Check all theme-switcher stories render with Vue components
6. Test theme switching via toolbar addon
7. Verify Vue-specific features work
8. Test controls for each component
9. Check accessibility panel shows no violations
10. Stop server with Ctrl+C

**Success Criteria**: All Vue stories render, theme switching works, no console errors

---

### T022 Test static build for components package
**Action**: Build and verify static Storybook:
1. Navigate to `packages/components`
2. Run `pnpm build-storybook`
3. Verify build completes in <60s
4. Check output in `/storybook-static/` at repo root
5. Verify bundle size per story <100KB
6. Open `storybook-static/index.html` in browser
7. Test all stories work in static build
8. Test theme switching in static build

**Success Criteria**: Build succeeds, static site works, performance targets met

---

## Phase 3.8: Cleanup and Documentation

### T023 Remove or archive old storybook package
**Files**: `packages/storybook/` directory
**Action**: Decision point - choose one:
- **Option A (Recommended)**: Move to `packages/storybook-deprecated/` for reference
- **Option B**: Delete entirely if confident migration is complete

**Steps**:
1. Verify all three new Storybook instances work
2. Verify all stories migrated successfully
3. Archive or delete `packages/storybook/`
4. Update root `pnpm-workspace.yaml` if needed

**Test**: Verify `pnpm install` still works at root

---

### T024 Update root README or documentation
**File**: `README.md` or `docs/storybook.md`
**Action**: Document new Storybook structure:
- Update documentation to reference three separate Storybook instances
- Add commands for running each instance
- Note that only components package produces static builds
- Link to `specs/004-relocate-storybook-stories/quickstart.md`

**Test**: Follow quickstart guide to ensure documentation is accurate

---

### T025 [P] Update CI/CD configuration (if applicable)
**File**: `.github/workflows/*.yml` or equivalent CI config
**Action**: Update Storybook-related CI jobs:
- Update story test commands to run in each package
- Update static build job to build from `packages/components`
- Update deployment configuration for static builds
- Verify visual regression tests point to new locations

**Test**: Trigger CI/CD pipeline and verify all jobs pass

---

### T026 Run type checking across all packages
**Action**: Verify TypeScript types are correct:
1. Run `pnpm type-check` in `packages/components`
2. Run `pnpm type-check` in `packages/angular`
3. Run `pnpm type-check` in `packages/vue`
4. Fix any type errors in story files

**Success Criteria**: No TypeScript errors in any package

---

### T027 Final validation against acceptance criteria
**Reference**: `specs/004-relocate-storybook-stories/spec.md`
**Action**: Verify all acceptance scenarios:
1. ✅ Components package Storybook shows framework-agnostic stories
2. ✅ Angular package Storybook shows Angular-specific stories with controls
3. ✅ Vue package Storybook shows Vue-specific stories with controls
4. ✅ Stories in each package reflect current component implementations
5. ✅ Each Storybook instance displays framework-specific story variants
6. ✅ Theme addon allows switching between themes in all packages
7. ✅ Static build exists only for components package
8. ✅ All packages can run Storybook independently

**Success Criteria**: All 8 acceptance scenarios pass

---

## Dependencies

```
Setup Phase (T001-T003):
  T001 [P] ─┐
  T002 [P] ─┼─→ Must complete before configuration tasks
  T003 [P] ─┘

Configuration Phase:
  Components: T004 → T005 → T006 → T013, T016 (sequential in same package)
  Angular:    T007 → T008 → T009 → T014, T017 (sequential in same package)
  Vue:        T010 → T011 → T012 → T015, T018 (sequential in same package)

  Note: T004-T006, T007-T009, T010-T012 can run in parallel (different packages)

Story Migration:
  Button:        T013 [P], T014 [P], T015 [P] (parallel - different packages)
  ThemeSwitcher: T016 [P], T017 [P], T018 [P] (parallel - different packages)

Testing Phase:
  T019, T020, T021, T022 (sequential - manual testing one at a time)

Cleanup:
  T023 → T024 → T025 [P] → T026 → T027 (sequential)
```

## Parallel Execution Examples

### Example 1: Install all dependencies simultaneously
```bash
# Launch T001-T003 in parallel (different packages)
cd packages/components && pnpm add -D @storybook/web-components-vite@^9.1.8 ... &
cd packages/angular && pnpm add -D @storybook/angular@^9.1.8 ... &
cd packages/vue && pnpm add -D @storybook/vue3-vite@^9.1.8 ... &
wait
```

### Example 2: Create button stories for all frameworks
```bash
# After configurations complete, create all button stories in parallel
# T013, T014, T015 can run simultaneously (different packages)
```

### Example 3: Create theme-switcher stories for all frameworks
```bash
# After button stories complete, create all theme-switcher stories in parallel
# T016, T017, T018 can run simultaneously (different packages)
```

---

## Notes

- **[P] tasks** = Different packages/files, no dependencies, can run in parallel
- **Sequential tasks** = Same package or dependencies between tasks
- **TDD not applicable** = This is a migration/refactoring task, not new feature development
- **Existing tests preserved** = Component unit tests remain unchanged
- **Manual testing required** = Visual validation crucial for Storybook stories
- **Commit strategy**: Commit after each phase completion
- **Rollback plan**: Keep old storybook package until T023 for easy rollback

---

## Validation Checklist
*GATE: Verify before marking feature complete*

- [x] All 3 packages have Storybook dependencies installed
- [x] All 3 packages have .storybook/ configurations
- [x] All 3 packages have npm scripts for running Storybook
- [x] All 2 components have stories in all 3 packages (6 story files total)
- [x] Components package has build-storybook script
- [x] Angular and Vue packages do NOT have build-storybook script
- [x] All configurations use same theme addon setup
- [x] All 32 DaisyUI themes configured in all packages
- [x] Each story file specifies exact file path
- [x] No task modifies same file as another [P] task
- [x] Tests come before implementation (N/A - migration task)
- [x] Static build tested and working (components package only)

---

**Total Tasks**: 27
**Estimated Time**: 8-12 hours
**Parallel Opportunities**: 9 tasks can run in parallel (T001-T003, T013-T015, T016-T018)
**Critical Path**: Setup → Components Config → Stories → Testing → Cleanup