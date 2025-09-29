# Tasks: Theme Switcher Component

**Input**: Design documents from `/specs/003-create-a-theme/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/, quickstart.md

## Execution Flow (main)
```
1. Load plan.md from feature directory ✓
   → Tech stack: TypeScript 5.x, Lit 3+, DaisyUI 5.1.25, Modern Basis tokens
   → Structure: Monorepo packages/components/, packages/tokens/, packages/storybook/
2. Load design documents ✓
   → data-model.md: 3 entities (ThemeConfiguration, UserPreference, ThemeState)
   → contracts/: 2 interface files (theme-switcher.interface.ts, theme-service.interface.ts)
   → quickstart.md: Integration examples and usage scenarios
3. Generate tasks by category ✓
   → Setup: project structure, dependencies, linting
   → Tests: contract tests, integration tests (TDD)
   → Core: models, services, component implementation
   → Integration: DOM integration, persistence, events
   → Polish: unit tests, performance, docs, Storybook
4. Apply task rules ✓
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Tests before implementation (TDD)
5. Number tasks sequentially (T001, T002...) ✓
6. Generate dependency graph ✓
7. SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
Monorepo structure based on plan.md:
- **Components**: `packages/components/src/theme-switcher/`
- **Tests**: `packages/components/src/theme-switcher/tests/`
- **Tokens**: `packages/tokens/src/` (existing)
- **Storybook**: `packages/storybook/stories/`

## Phase 3.1: Setup
- [ ] T001 Create theme-switcher directory structure in packages/components/src/theme-switcher/
- [ ] T002 Initialize TypeScript project configuration for theme-switcher component
- [ ] T003 [P] Configure Vitest test runner for packages/components/src/theme-switcher/tests/
- [ ] T004 [P] Configure ESLint and Prettier for TypeScript/Lit component

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**

### Contract Tests (Interface Validation)
- [ ] T005 [P] Run existing theme-switcher contract tests in specs/003-create-a-theme/contracts/tests/theme-switcher.contract.test.ts
- [ ] T006 [P] Run existing theme-service contract tests in specs/003-create-a-theme/contracts/tests/theme-service.contract.test.ts
- [ ] T007 [P] Verify all contract tests fail (no implementation exists yet)

### Unit Tests (Component Behavior)
- [ ] T008 [P] Unit tests for ThemeConfiguration model in packages/components/src/theme-switcher/tests/theme-configuration.test.ts
- [ ] T009 [P] Unit tests for UserPreference model in packages/components/src/theme-switcher/tests/user-preference.test.ts
- [ ] T010 [P] Unit tests for ThemeState model in packages/components/src/theme-switcher/tests/theme-state.test.ts
- [ ] T011 [P] Unit tests for SystemIntegrationService in packages/components/src/theme-switcher/tests/system-integration.service.test.ts
- [ ] T012 [P] Unit tests for ThemePersistenceService in packages/components/src/theme-switcher/tests/theme-persistence.service.test.ts
- [ ] T013 [P] Unit tests for DOMIntegrationService in packages/components/src/theme-switcher/tests/dom-integration.service.test.ts

### Integration Tests (Component Workflows)
- [ ] T014 [P] Integration test for theme switching workflow in packages/components/src/theme-switcher/tests/theme-switching.integration.test.ts
- [ ] T015 [P] Integration test for system preference detection in packages/components/src/theme-switcher/tests/system-preference.integration.test.ts
- [ ] T016 [P] Integration test for theme persistence across sessions in packages/components/src/theme-switcher/tests/persistence.integration.test.ts
- [ ] T017 [P] Integration test for accessibility compliance in packages/components/src/theme-switcher/tests/accessibility.integration.test.ts

## Phase 3.3: Core Implementation (ONLY after tests are failing)

### Data Models
- [ ] T018 [P] ThemeConfiguration model in packages/components/src/theme-switcher/models/theme-configuration.ts
- [ ] T019 [P] UserPreference model in packages/components/src/theme-switcher/models/user-preference.ts
- [ ] T020 [P] ThemeState model in packages/components/src/theme-switcher/models/theme-state.ts
- [ ] T021 [P] Type definitions index in packages/components/src/theme-switcher/models/index.ts

### Service Layer
- [ ] T022 [P] SystemIntegrationService implementation in packages/components/src/theme-switcher/services/system-integration.service.ts
- [ ] T023 [P] ThemePersistenceService implementation in packages/components/src/theme-switcher/services/theme-persistence.service.ts
- [ ] T024 [P] DOMIntegrationService implementation in packages/components/src/theme-switcher/services/dom-integration.service.ts
- [ ] T025 [P] ThemeConfigService implementation in packages/components/src/theme-switcher/services/theme-config.service.ts
- [ ] T026 ThemeService main orchestrator in packages/components/src/theme-switcher/services/theme.service.ts
- [ ] T027 [P] Service layer index in packages/components/src/theme-switcher/services/index.ts

### Component Implementation
- [ ] T028 Lit component base class in packages/components/src/theme-switcher/theme-switcher.component.ts
- [ ] T029 Component styles and CSS variables in packages/components/src/theme-switcher/theme-switcher.styles.ts
- [ ] T030 Event handling and custom events in packages/components/src/theme-switcher/theme-switcher.events.ts
- [ ] T031 Accessibility implementation (ARIA, keyboard nav) in packages/components/src/theme-switcher/theme-switcher.accessibility.ts
- [ ] T032 Component registration and exports in packages/components/src/theme-switcher/index.ts

## Phase 3.4: Integration

### Theme Integration
- [ ] T033 Integration with Modern Basis tokens in packages/tokens/src/themes.ts
- [ ] T034 DaisyUI CSS variable mapping and validation
- [ ] T035 Theme configuration loading from @modern-basis/tokens
- [ ] T036 DOM theme application with data-theme attribute

### Component Registration
- [ ] T037 Update packages/components/src/index.ts to export theme-switcher
- [ ] T038 Custom element registration and global availability
- [ ] T039 Web Components manifest generation for IDE support

### Error Handling and Logging
- [ ] T040 Error boundary implementation for component failures
- [ ] T041 Graceful degradation when localStorage unavailable
- [ ] T042 Error reporting and debugging utilities

## Phase 3.5: Polish

### End-to-End Tests
- [ ] T043 [P] Playwright E2E test for theme switching user flow in packages/components/src/theme-switcher/tests/e2e/theme-switching.e2e.test.ts
- [ ] T044 [P] Playwright E2E test for accessibility compliance in packages/components/src/theme-switcher/tests/e2e/accessibility.e2e.test.ts
- [ ] T045 [P] Visual regression tests for all theme states in packages/components/src/theme-switcher/tests/e2e/visual-regression.test.ts

### Performance & Bundle Optimization
- [ ] T046 Bundle size analysis and optimization (<10KB target)
- [ ] T047 Performance testing for theme switch time (<50ms target)
- [ ] T048 Tree-shaking optimization and dead code elimination
- [ ] T049 Lazy loading implementation for non-critical features

### Documentation & Storybook
- [ ] T050 [P] Storybook story with all theme states in packages/storybook/stories/theme-switcher.stories.ts
- [ ] T051 [P] Interactive Storybook controls and usage examples
- [ ] T052 [P] Component API documentation with JSDoc
- [ ] T053 [P] Update quickstart.md with final API examples

### Final Validation
- [ ] T054 Verify all contract tests now pass with implementation
- [ ] T055 Run complete test suite and achieve ≥80% coverage
- [ ] T056 Performance benchmarking and Web Vitals validation
- [ ] T057 Accessibility audit with axe-core and manual testing
- [ ] T058 Cross-browser compatibility testing (Chrome, Firefox, Safari, Edge)

## Dependencies

### Sequential Dependencies
- **Setup First**: T001-T004 must complete before any other tasks
- **Tests Before Implementation**: T005-T017 must complete and FAIL before T018-T058
- **Models Before Services**: T018-T021 must complete before T022-T027
- **Services Before Component**: T022-T027 must complete before T028-T032
- **Core Before Integration**: T018-T032 must complete before T033-T042
- **Integration Before Polish**: T033-T042 must complete before T043-T058

### Blocking Dependencies
- T026 (ThemeService) blocks T028 (component implementation)
- T028 (component base) blocks T029-T031 (component features)
- T032 (component exports) blocks T037-T038 (registration)
- T037-T038 (registration) blocks T043-T045 (E2E tests)
- T050-T051 (Storybook) requires T037-T038 (registration)

## Parallel Execution Examples

### Phase 3.2: Contract & Unit Tests
```bash
# Run all failing tests in parallel (different files)
Task: "Run existing theme-switcher contract tests"
Task: "Run existing theme-service contract tests"
Task: "Unit tests for ThemeConfiguration model"
Task: "Unit tests for UserPreference model"
Task: "Unit tests for ThemeState model"
Task: "Unit tests for SystemIntegrationService"
Task: "Unit tests for ThemePersistenceService"
Task: "Unit tests for DOMIntegrationService"
```

### Phase 3.3: Data Models
```bash
# Implement all models in parallel (different files)
Task: "ThemeConfiguration model in packages/components/src/theme-switcher/models/theme-configuration.ts"
Task: "UserPreference model in packages/components/src/theme-switcher/models/user-preference.ts"
Task: "ThemeState model in packages/components/src/theme-switcher/models/theme-state.ts"
Task: "Type definitions index in packages/components/src/theme-switcher/models/index.ts"
```

### Phase 3.3: Service Layer
```bash
# Implement independent services in parallel
Task: "SystemIntegrationService implementation"
Task: "ThemePersistenceService implementation"
Task: "DOMIntegrationService implementation"
Task: "ThemeConfigService implementation"
# Then T026 ThemeService (depends on others)
```

### Phase 3.5: Polish Tasks
```bash
# Documentation and final testing in parallel
Task: "Storybook story with all theme states"
Task: "Interactive Storybook controls and usage examples"
Task: "Component API documentation with JSDoc"
Task: "Update quickstart.md with final API examples"
```

## Task Generation Rules
*Applied during main() execution*

1. **From Contracts** ✓:
   - theme-switcher.interface.ts → T005 contract test
   - theme-service.interface.ts → T006 contract test

2. **From Data Model** ✓:
   - ThemeConfiguration entity → T018 model + T008 test
   - UserPreference entity → T019 model + T009 test
   - ThemeState entity → T020 model + T010 test

3. **From User Stories** ✓:
   - Theme switching workflow → T014 integration test
   - System preference detection → T015 integration test
   - Persistence across sessions → T016 integration test
   - Accessibility compliance → T017 integration test

4. **Ordering** ✓:
   - Setup → Tests → Models → Services → Component → Integration → Polish

## Validation Checklist
*GATE: Checked before execution*

- [x] All contracts have corresponding tests (T005-T006)
- [x] All entities have model tasks (T018-T020) and tests (T008-T010)
- [x] All tests come before implementation (T005-T017 before T018-T058)
- [x] Parallel tasks truly independent (marked [P])
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task

## Notes
- Contract tests already exist and will fail initially (TDD approach)
- [P] tasks = different files, no dependencies
- Verify tests fail before implementing
- Target: ≥80% test coverage, <10KB bundle, <50ms theme switching
- All tasks must pass constitutional requirements (WCAG 2.1 AA, TypeScript strict, performance)
- Commit after completing each task group (setup, tests, models, services, component, integration, polish)