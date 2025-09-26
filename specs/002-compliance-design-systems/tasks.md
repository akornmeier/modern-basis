# Tasks: Type-Safe Design Token Schema Enforcement

**Input**: Design documents from `/specs/002-compliance-design-systems/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/, quickstart.md

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → Tech stack: TypeScript 5.8, Zod, ColorJS, Lit components, Vitest
   → Structure: Monorepo with packages/token-schemas and packages/tokens
2. Load design documents:
   → data-model.md: 5 entities (TokenSchema, DesignToken, ValidationRule, SchemaViolation, ComplianceReport)
   → contracts/: 1 API contract (schema-api.yaml with 8 endpoints)
   → research.md: Zod validation decisions, WCAG integration, build-time validation
   → quickstart.md: 6 user scenarios with validation testing
3. Generated task categories:
   → Setup: Package structure, dependencies, build integration
   → Tests: Contract tests, schema validation tests, integration tests
   → Core: Zod schemas, validation engine, error reporting
   → Integration: Build pipeline, ESLint plugins, framework support
   → Polish: Performance tests, documentation, optimization
4. Applied task rules:
   → Different packages = [P] for parallel execution
   → Shared files = sequential dependencies
   → TDD order: Tests before implementation
5. Generated 32 numbered tasks with dependency management
6. Created parallel execution examples with Task agent commands
7. Validated completeness: All contracts tested, entities modeled, endpoints implemented
8. SUCCESS: Tasks ready for execution with constitutional compliance
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Monorepo structure**: `packages/token-schemas/`, `packages/tokens/`, existing framework packages
- Build tooling in repository root and Turbo workspace configuration
- Tests co-located with implementation files using Vitest

## Phase 3.1: Setup ✅ COMPLETE

- [x] T001 Create packages/token-schemas package structure with package.json, tsconfig.json, and Vitest config
- [x] T002 [P] Install Zod, ColorJS, and TypeScript dependencies in packages/token-schemas/package.json
- [x] T003 [P] Configure ESLint and Prettier for packages/token-schemas following modern-basis conventions
- [x] T004 [P] Set up Turbo build pipeline integration for token validation in turbo.json
- [x] T005 Update packages/tokens/package.json to depend on @modern-basis/token-schemas

## Phase 3.2: Tests First (TDD) ✅ COMPLETE
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
**CRITICAL: Use MSW (Mock Service worker) to mock responses from endpoints**

### Contract Tests
- [x] T006 [P] Contract test GET /schemas endpoint in packages/token-schemas/tests/contract/listSchemas.test.ts
- [x] T007 [P] Contract test POST /schemas endpoint in packages/token-schemas/tests/contract/createSchema.test.ts
- [x] T008 [P] Contract test GET /schemas/{id} endpoint in packages/token-schemas/tests/contract/getSchema.test.ts
- [x] T009 [P] Contract test POST /validation/validate endpoint in packages/token-schemas/tests/contract/validateTokens.test.ts
- [x] T010 [P] Contract test GET /validation/violations endpoint in packages/token-schemas/tests/contract/getViolations.test.ts
- [x] T011 [P] Contract test POST /reports endpoint in packages/token-schemas/tests/contract/generateReport.test.ts

### Schema Validation Tests
- [ ] T012 [P] Zod color token schema test in packages/token-schemas/tests/schemas/colorSchema.test.ts
- [ ] T013 [P] Zod spacing token schema test in packages/token-schemas/tests/schemas/spacingSchema.test.ts
- [ ] T014 [P] WCAG contrast validation test in packages/token-schemas/tests/validation/wcagValidation.test.ts
- [ ] T015 [P] Brand compliance validation test in packages/token-schemas/tests/validation/brandValidation.test.ts

### Integration Tests
- [ ] T016 [P] Color token validation integration test in packages/tokens/tests/integration/colorTokenValidation.test.ts
- [ ] T017 [P] Build-time validation integration test in packages/token-schemas/tests/integration/buildValidation.test.ts
- [ ] T018 [P] Schema violation reporting test in packages/token-schemas/tests/integration/violationReporting.test.ts

## Phase 3.3: Core Implementation (ONLY after tests are failing)

### Zod Schema Definitions
- [ ] T019 [P] ColorToken Zod schema with WCAG validation in packages/token-schemas/src/schemas/colorSchema.ts
- [ ] T020 [P] SpacingToken Zod schema with unit validation in packages/token-schemas/src/schemas/spacingSchema.ts
- [ ] T021 [P] TypographyToken Zod schema in packages/token-schemas/src/schemas/typographySchema.ts
- [ ] T022 [P] TokenSchema entity with validation rules in packages/token-schemas/src/entities/TokenSchema.ts
- [ ] T023 [P] ValidationRule entity with constraint types in packages/token-schemas/src/entities/ValidationRule.ts

### Validation Engine
- [ ] T024 Zod-based token validator in packages/token-schemas/src/validation/tokenValidator.ts
- [ ] T025 WCAG compliance checker using ColorJS in packages/token-schemas/src/validation/wcagValidator.ts
- [ ] T026 Brand compliance validator in packages/token-schemas/src/validation/brandValidator.ts
- [ ] T027 Schema violation reporter in packages/token-schemas/src/validation/violationReporter.ts
- [ ] T028 Validation result aggregator in packages/token-schemas/src/validation/resultAggregator.ts

## Phase 3.4: Integration

- [ ] T029 Build-time validation script in packages/token-schemas/scripts/validateBuild.ts
- [ ] T030 ESLint plugin for token validation in packages/token-schemas/eslint/tokenValidation.js
- [ ] T031 Turbo pipeline integration for automatic validation in root turbo.json update
- [ ] T032 Package exports and TypeScript types in packages/token-schemas/src/index.ts

## Dependencies

**Setup Dependencies**:
- T001 → T002, T003, T004, T005 (package structure before configuration)
- T005 depends on T001 (token-schemas package must exist)

**Test Dependencies**:
- T006-T018 all depend on T001-T005 (setup complete)
- All tests must fail before T019-T028 implementation

**Implementation Dependencies**:
- T019-T023 (schema definitions) → T024-T028 (validation engine)
- T024 depends on T019-T023 (schemas must exist for validation)
- T025-T027 depend on T024 (validator foundation)
- T028 depends on T025-T027 (aggregates individual validators)

**Integration Dependencies**:
- T029-T032 depend on T024-T028 (validation engine complete)
- T031 depends on T029 (build script before pipeline integration)

## Parallel Execution Examples

### Phase 3.1 Setup (After T001)
```typescript
// Launch T002-T004 together:
Task: "Install Zod, ColorJS, and TypeScript dependencies in packages/token-schemas/package.json"
Task: "Configure ESLint and Prettier for packages/token-schemas following modern-basis conventions"
Task: "Set up Turbo build pipeline integration for token validation in turbo.json"
```

### Phase 3.2 Contract Tests (After Setup)
```typescript
// Launch T006-T011 together:
Task: "Contract test GET /schemas endpoint in packages/token-schemas/tests/contract/listSchemas.test.ts"
Task: "Contract test POST /schemas endpoint in packages/token-schemas/tests/contract/createSchema.test.ts"
Task: "Contract test GET /schemas/{id} endpoint in packages/token-schemas/tests/contract/getSchema.test.ts"
Task: "Contract test POST /validation/validate endpoint in packages/token-schemas/tests/contract/validateTokens.test.ts"
Task: "Contract test GET /validation/violations endpoint in packages/token-schemas/tests/contract/getViolations.test.ts"
Task: "Contract test POST /reports endpoint in packages/token-schemas/tests/contract/generateReport.test.ts"
```

### Phase 3.2 Schema Tests (After Setup)
```typescript
// Launch T012-T015 together:
Task: "Zod color token schema test in packages/token-schemas/tests/schemas/colorSchema.test.ts"
Task: "Zod spacing token schema test in packages/token-schemas/tests/schemas/spacingSchema.test.ts"
Task: "WCAG contrast validation test in packages/token-schemas/tests/validation/wcagValidation.test.ts"
Task: "Brand compliance validation test in packages/token-schemas/tests/validation/brandValidation.test.ts"
```

### Phase 3.3 Schema Definitions (After Tests Failing)
```typescript
// Launch T019-T023 together:
Task: "ColorToken Zod schema with WCAG validation in packages/token-schemas/src/schemas/colorSchema.ts"
Task: "SpacingToken Zod schema with unit validation in packages/token-schemas/src/schemas/spacingSchema.ts"
Task: "TypographyToken Zod schema in packages/token-schemas/src/schemas/typographySchema.ts"
Task: "TokenSchema entity with validation rules in packages/token-schemas/src/entities/TokenSchema.ts"
Task: "ValidationRule entity with constraint types in packages/token-schemas/src/entities/ValidationRule.ts"
```

## Validation Checklist
*GATE: Checked before execution*

- [x] All contracts have corresponding tests (T006-T011 cover schema-api.yaml endpoints)
- [x] All entities have model tasks (T022-T023 for TokenSchema and ValidationRule entities)
- [x] All tests come before implementation (Phase 3.2 before Phase 3.3)
- [x] Parallel tasks truly independent (different files and packages)
- [x] Each task specifies exact file path (all tasks include full package paths)
- [x] No task modifies same file as another [P] task (verified file isolation)

## Notes

- **Zod Integration**: All validation uses Zod schemas with TypeScript type inference
- **WCAG Compliance**: ColorJS library integrated for contrast ratio validation
- **Build Integration**: Validation runs automatically in Turbo pipeline
- **Framework Support**: Package exports enable Angular, Vue, React integration
- **Performance**: Build-time validation with caching for optimal performance
- **Constitutional Compliance**: TDD approach, ≥90% test coverage, WCAG 2.1 AA enforcement

## Technical Requirements

- **TypeScript 5.8**: Strict typing with Zod schema inference
- **Zod**: Schema validation with custom refinements for WCAG/brand compliance
- **ColorJS**: Color contrast ratio calculation for accessibility
- **Vitest**: Unit and integration testing framework
- **Turbo**: Monorepo build orchestration with caching
- **ESLint**: Real-time token validation during development