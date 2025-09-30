# Modern Basis Framework Demos

Framework-specific demonstrations showing the developer experience in real-world usage.

## Purpose

These demos show stakeholders how developers in **their specific framework** experience the validation system:

1. **IDE Experience**: TypeScript errors, hover tooltips, autocomplete
2. **Development Workflow**: Console warnings in browser dev tools
3. **Framework Integration**: How validation integrates with framework patterns
4. **Real Code**: Actual code developers would write, not abstract examples

---

## Demo Applications

### 1. React Demo (`react-demo/`)
**Status**: 🚧 Planned

**Features:**
- Create React App with TypeScript
- Modern Basis components integrated
- Live examples showing:
  - TypeScript errors in VSCode
  - Console warnings in browser
  - Accessible patterns
  - Inaccessible patterns (commented out with errors)

**Demo Flow:**
1. Show VSCode with React component
2. Try to create icon-only button without ariaLabel → TypeScript error
3. Hover over props → Rich JSDoc documentation
4. Fix the error → Code compiles
5. Run dev server → Console warnings for edge cases

### 2. Vue Demo (`vue-demo/`)
**Status**: 🚧 Planned

**Features:**
- Vite + Vue 3 + TypeScript
- Modern Basis components integrated
- Live examples showing:
  - TypeScript errors in VSCode with Vue SFC
  - Template prop validation
  - Composition API integration
  - Console warnings in dev mode

**Demo Flow:**
1. Show VSCode with Vue SFC
2. Use button component in template
3. TypeScript validates props in script setup
4. Hover tooltips work in template
5. Browser shows console warnings

### 3. Angular Demo (`angular-demo/`)
**Status**: 🚧 Planned

**Features:**
- Angular 18+ with TypeScript
- Modern Basis components integrated
- Live examples showing:
  - TypeScript errors in VSCode
  - Template type checking
  - Component integration
  - Development-mode validation

**Demo Flow:**
1. Show VSCode with Angular component
2. Use button in template with property binding
3. TypeScript validates bound properties
4. Angular template compiler enforces types
5. Console warnings in development

---

## Alternative: Screen Recording Strategy

Instead of building full demo apps, create **screen recordings** showing:

### Recording 1: TypeScript in Action (2 minutes)
1. Open VSCode with a React/Vue/Angular file
2. Start typing button component with icon-only
3. TypeScript error appears inline with red squiggle
4. Hover shows documentation with examples
5. Add ariaLabel → Error disappears
6. Show autocomplete suggesting ariaLabel

### Recording 2: Runtime Validation (2 minutes)
1. Open browser with dev tools
2. Render button with accessibility issue
3. Console shows styled warning message
4. Click "Show" link to documentation
5. Fix the issue → Warning disappears

### Recording 3: Framework Integration (3 minutes)
1. Show React component with validation
2. Show Vue component with validation
3. Show Angular component with validation
4. Emphasize: Same validation, different frameworks

---

## Minimal Viable Demo (Fastest Approach)

Create **one annotated code example** per framework with screenshots:

### React Example with Screenshots

**File: `demos/react-demo/BadButton.tsx`**
```tsx
// ❌ TypeScript Error - This won't compile
import { ButtonProps } from '@modern-basis/tokens';

export function BadButton() {
  const props: ButtonProps = {
    iconStart: '🗑️'
    // TypeScript Error: Property 'ariaLabel' is missing
  };

  return <modern-button {...props} />;
}
```

**Screenshot 1**: VSCode showing red squiggly underline
**Screenshot 2**: Error message on hover
**Screenshot 3**: JSDoc documentation on hover

**File: `demos/react-demo/GoodButton.tsx`**
```tsx
// ✅ TypeScript Happy - Compiles successfully
import { ButtonProps } from '@modern-basis/tokens';

export function GoodButton() {
  const props: ButtonProps = {
    iconStart: '🗑️',
    ariaLabel: 'Delete item' // ← Fixed!
  };

  return <modern-button {...props} />;
}
```

**Screenshot 4**: No errors, green checkmark in VSCode

---

## Presentation Strategy

### Option A: Live Demo (High Impact, High Risk)
- Show VSCode + browser side-by-side
- Type code live showing errors appear
- Show console warnings in real-time
- **Risk**: Technical issues during presentation

### Option B: Screen Recording (Medium Impact, Zero Risk)
- Pre-record 3 short videos (2-3 min each)
- Show exact same flow as live demo
- Can replay, pause, rewind as needed
- **Benefit**: Perfect execution every time

### Option C: Annotated Screenshots (Low Impact, Zero Risk)
- Series of screenshots with annotations
- Step-by-step walkthrough
- Easy to include in slide deck
- **Benefit**: Works in any presentation format

### Option D: Hybrid Approach (Best of Both)
1. **Storybook Interactive Demo** (live) - Show the validation system
2. **Screen Recording** (video) - Show IDE experience
3. **Code Examples** (screenshots) - Framework-specific patterns
4. **Q&A** (live coding) - Answer specific questions

---

## Recommended Next Steps

### Quick Win (1-2 hours):
1. Create annotated code examples for React, Vue, Angular
2. Take screenshots of VSCode showing:
   - TypeScript errors
   - Hover documentation
   - Autocomplete
   - Fixed code compiling
3. Update DX-DEMO-GUIDE.md with these examples

### Medium Effort (4-6 hours):
1. Record 3 short screen recordings:
   - TypeScript in Action (React)
   - TypeScript in Action (Vue)
   - TypeScript in Action (Angular)
2. Include in presentation deck
3. Upload to internal video platform

### Full Demo Apps (2-3 days):
1. Create minimal Vite/CRA apps for each framework
2. Include both good and bad examples
3. Add README with demo instructions
4. Set up easy launch scripts

---

## What Would Be Most Valuable for Your Stakeholders?

**Consider:**
- **Technical Audience** (Engineering leads): Full demo apps, live coding
- **Business Stakeholders** (PMs, Executives): Screen recordings, ROI focus
- **Mixed Audience**: Storybook demo + short videos + code examples

**Questions to Answer:**
1. Will stakeholders be technical enough to appreciate IDE features?
2. Do they prefer live demos or pre-recorded content?
3. How much time do you have for the presentation?
4. What's your confidence level with live demos?

---

## Framework Integration Talking Points

### For React Teams:
- "Works seamlessly with React's TypeScript support"
- "useEffect validation catches dynamic prop combinations"
- "JSX props are type-checked at compile-time"
- "Zero runtime overhead in production builds"

### For Vue Teams:
- "Full TypeScript support in SFCs"
- "Template props validated at compile-time"
- "Composition API integration with watch/reactive"
- "Works with Vue 3's improved TypeScript support"

### For Angular Teams:
- "Leverages Angular's built-in TypeScript compilation"
- "Template type checking enforces prop types"
- "OnInit lifecycle hook for validation"
- "Aligns with Angular's strict mode best practices"

---

## Success Metrics to Highlight

When showing demos, emphasize:

1. **Time to First Error**: Seconds (in IDE) vs Hours/Days (in production)
2. **Developer Learning**: Tooltips teach accessibility best practices
3. **Consistency**: Same standards across all frameworks
4. **Adoption**: Zero configuration, works out of the box

---

## Need Help?

Let me know which approach you prefer and I can:
1. Create annotated code examples with instructions
2. Script out screen recordings you can make
3. Build minimal demo apps for each framework
4. Create a presentation deck combining all approaches