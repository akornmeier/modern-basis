
# Implementation Plan: Theme Switcher Component

**Branch**: `003-create-a-theme` | **Date**: 2025-09-26 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/003-create-a-theme/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Fill the Constitution Check section based on the content of the constitution document.
4. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
5. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
6. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, `GEMINI.md` for Gemini CLI, `QWEN.md` for Qwen Code or `AGENTS.md` for opencode).
7. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
8. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
9. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
Develop a theme switcher web component that enables Modern Basis design system users to switch between light, dark, and high-contrast themes. The component will integrate with DaisyUI theming infrastructure by setting `data-theme` attributes on the HTML element. Technical approach: Lit web component following the theme-change package pattern with localStorage persistence and system preference integration.

## Technical Context
**Language/Version**: TypeScript 5.x, Lit 3+
**Primary Dependencies**: Lit 3+, DaisyUI 4.12.10, Modern Basis tokens, theme-change (reference implementation)
**Storage**: localStorage for theme persistence
**Testing**: Vitest for unit tests, Playwright for E2E tests
**Target Platform**: Web browsers (Chrome 90+, Firefox 88+, Safari 14+)
**Project Type**: web - component library addition
**Performance Goals**: <50ms theme switch time, <10KB component bundle size
**Constraints**: Must work with existing DaisyUI infrastructure, WCAG 2.1 AA compliant, no page refresh on switch
**Scale/Scope**: Single reusable web component for all Modern Basis applications

**Additional Context from User Input**:
- Inspired by theme-change package (https://github.com/saadeghi/theme-change)
- Three active themes: modern-light, modern-dark, modern-high-contrast
- Sets `data-theme` attribute on HTML element
- Defaults to user system preference or light theme if not set

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Design System Compliance
- ✅ Component will use established Modern Basis design tokens
- ✅ Will include proper accessibility annotations and WCAG 2.1 AA compliance
- ✅ Documentation will be provided in Storybook with usage examples
- ✅ No custom styling outside design system - uses DaisyUI infrastructure

### Code Quality Standards
- ✅ Will follow TypeScript strict mode with zero warnings
- ✅ Component will have single purpose: theme switching
- ✅ Interfaces will be clear and testable
- ✅ Complexity will stay within thresholds (simple dropdown/selector component)

### Testing Excellence (NON-NEGOTIABLE)
- ✅ TDD approach: Tests written first (failing), then implementation
- ✅ Unit test coverage target: ≥80% for UI component
- ✅ Visual regression tests will be created for theme states
- ✅ Integration tests will cover theme switching workflow and accessibility

### User Experience Consistency
- ✅ WCAG 2.1 AA accessibility standards will be met
- ✅ Interaction patterns consistent with Modern Basis components
- ✅ Loading, error, and empty states will be designed
- ✅ Usability will be validated through Storybook examples

### Performance Requirements
- ✅ Bundle size target: <10KB (well under 50KB limit)
- ✅ Render time: <16ms for 60fps (simple component)
- ✅ No impact on Web Vitals (client-side only)
- ✅ Performance will be measured and documented

**Initial Check Result**: PASS - All constitutional requirements can be met

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)
```
# Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure]
```

**Structure Decision**: Monorepo structure (Modern Basis existing structure):
```
packages/
├── components/
│   ├── src/
│   │   ├── theme-switcher/
│   │   │   ├── theme-switcher.ts        # Lit component
│   │   │   ├── theme-switcher.styles.ts # Component styles
│   │   │   ├── theme-switcher.test.ts   # Unit tests
│   │   │   └── index.ts                 # Exports
│   │   └── index.ts                     # Updated exports
│   └── package.json
├── tokens/
│   └── src/
│       └── themes.ts                    # Theme definitions (existing)
└── storybook/
    └── stories/
        └── theme-switcher.stories.ts    # Component documentation
```

## Phase 0: Outline & Research
1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:
   ```
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts
*Prerequisites: research.md complete*

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Generate contract tests** from contracts:
   - One test file per endpoint
   - Assert request/response schemas
   - Tests must fail (no implementation yet)

4. **Extract test scenarios** from user stories:
   - Each story → integration test scenario
   - Quickstart test = story validation steps

5. **Update agent file incrementally** (O(1) operation):
   - Run `.specify/scripts/bash/update-agent-context.sh claude`
     **IMPORTANT**: Execute it exactly as specified above. Do not add or remove any arguments.
   - If exists: Add only NEW tech from current plan
   - Preserve manual additions between markers
   - Update recent changes (keep last 3)
   - Keep under 150 lines for token efficiency
   - Output to repository root

**Output**: data-model.md, /contracts/*, failing tests, quickstart.md, agent-specific file

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*
