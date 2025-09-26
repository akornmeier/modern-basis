# Data Model: Type-Safe Design Token Schema Enforcement

## Core Entities

### TokenSchema
Defines the structure, constraints, and valid values for a specific token type.

**Fields**:
- `id: string` - Unique identifier (e.g., "color-schema-v1", "spacing-schema-v2")
- `name: string` - Human-readable name (e.g., "Color Token Schema")
- `version: semver` - Schema version using semantic versioning
- `tokenType: TokenType` - Type of tokens this schema validates
- `rules: ValidationRule[]` - Array of validation rules to apply
- `metadata: SchemaMetadata` - Additional schema configuration
- `createdAt: ISO8601` - Schema creation timestamp
- `updatedAt: ISO8601` - Last modification timestamp

**Relationships**:
- Has many `ValidationRule` entities
- Validates many `DesignToken` entities
- Belongs to `TokenType` category

**Validation Rules**:
- ID must be unique across all schemas
- Version must follow semantic versioning format
- At least one validation rule must be defined
- Token type must be from supported enum

**State Transitions**:
- Draft → Active (when published)
- Active → Deprecated (when superseded by newer version)
- Deprecated → Archived (after migration period)

### DesignToken
A named value in the design system that must conform to its associated schema.

**Fields**:
- `name: string` - Token identifier (e.g., "color-primary-500", "spacing-md")
- `value: TokenValue` - The actual token value (color, size, etc.)
- `type: TokenType` - Category of token (color, spacing, typography, etc.)
- `description?: string` - Optional human-readable description
- `tags: string[]` - Categorization tags for grouping and filtering
- `aliases: string[]` - Alternative names for the token
- `deprecated: boolean` - Whether token is marked for removal
- `schemaId: string` - Reference to governing TokenSchema
- `metadata: TokenMetadata` - Additional token properties

**Relationships**:
- Belongs to one `TokenSchema`
- May be referenced by many `Component` entities
- May have many `SchemaViolation` entities

**Validation Rules**:
- Name must be unique within token type
- Value must conform to associated schema rules
- Deprecated tokens must have migration path documentation
- Schema ID must reference valid, active schema

### ValidationRule
Specific constraints within a schema that tokens must satisfy.

**Fields**:
- `id: string` - Unique rule identifier
- `name: string` - Rule name (e.g., "WCAG Contrast Ratio", "Brand Color Compliance")
- `type: RuleType` - Category of validation (format, range, compliance, etc.)
- `constraint: RuleConstraint` - The actual validation logic
- `severity: Severity` - Error, warning, or info level
- `message: string` - Error message template for violations
- `enabled: boolean` - Whether rule is currently active

**Relationships**:
- Belongs to one `TokenSchema`
- May generate many `SchemaViolation` entities

**Validation Rules**:
- Constraint must be valid for rule type
- Message must include placeholder for token name
- Severity must be from supported enum

### SchemaViolation
An instance where a design token or its usage does not meet schema requirements.

**Fields**:
- `id: string` - Unique violation identifier
- `tokenName: string` - Name of violating token
- `ruleId: string` - Validation rule that was violated
- `severity: Severity` - Error level of the violation
- `message: string` - Specific error message
- `location: ViolationLocation` - Where violation was detected
- `suggestedFix?: string` - Automated fix suggestion if available
- `detectedAt: ISO8601` - When violation was first detected
- `resolvedAt?: ISO8601` - When violation was resolved

**Relationships**:
- References one `DesignToken`
- References one `ValidationRule`
- May belong to one `ComplianceReport`

**Validation Rules**:
- Token name must reference existing token
- Rule ID must reference existing validation rule
- Resolved violations cannot be modified

### ComplianceReport
Documentation of schema adherence status across the design system.

**Fields**:
- `id: string` - Unique report identifier
- `name: string` - Report name (e.g., "Q4 2025 Compliance Audit")
- `scope: ReportScope` - What was included in the report
- `generatedAt: ISO8601` - Report generation timestamp
- `violationCount: number` - Total number of violations found
- `complianceScore: number` - Percentage of tokens in compliance (0-100)
- `status: ReportStatus` - Draft, final, or archived
- `summary: ReportSummary` - High-level findings and metrics

**Relationships**:
- Contains many `SchemaViolation` entities
- May reference multiple `TokenSchema` entities

**Validation Rules**:
- Compliance score must be between 0 and 100
- Violation count must match actual violations in scope
- Final reports cannot be modified

## Enums and Types

### TokenType
```typescript
enum TokenType {
  COLOR = 'color',
  SPACING = 'spacing',
  TYPOGRAPHY = 'typography',
  BORDER = 'border',
  SHADOW = 'shadow',
  ANIMATION = 'animation',
  RADIUS = 'radius',
  OPACITY = 'opacity',
  Z_INDEX = 'z-index'
}
```

### RuleType
```typescript
enum RuleType {
  FORMAT_VALIDATION = 'format',           // Color hex, units, etc.
  RANGE_VALIDATION = 'range',             // Min/max values
  WCAG_COMPLIANCE = 'wcag',               // Accessibility standards
  BRAND_COMPLIANCE = 'brand',             // Corporate brand rules
  NAMING_CONVENTION = 'naming',           // Token naming patterns
  DEPENDENCY_CHECK = 'dependency'         // Token reference validation
}
```

### Severity
```typescript
enum Severity {
  ERROR = 'error',     // Blocks build/deployment
  WARNING = 'warning', // Reported but allows build
  INFO = 'info'        // Informational only
}
```

## Complex Types

### TokenValue
```typescript
type TokenValue =
  | ColorValue          // Hex, RGB, HSL, named colors
  | SpacingValue        // px, rem, em units
  | TypographyValue     // Font families, sizes, weights
  | BorderValue         // Width, style, color combinations
  | ShadowValue         // Box shadow definitions
  | AnimationValue      // Timing, easing, duration
  | RadiusValue         // Border radius definitions
  | OpacityValue        // Transparency values
  | ZIndexValue;        // Stacking order values
```

### RuleConstraint
```typescript
type RuleConstraint = {
  pattern?: RegExp;                    // For format validation
  min?: number;                        // Minimum value
  max?: number;                        // Maximum value
  allowedValues?: TokenValue[];        // Enumerated valid values
  contrastRatio?: number;              // WCAG contrast requirement
  brandColors?: string[];              // Approved brand color list
  namingPattern?: RegExp;              // Token naming convention
  requiredTokens?: string[];           // Dependencies that must exist
};
```

### SchemaMetadata
```typescript
type SchemaMetadata = {
  category: string;                    // Schema grouping
  owner: string;                       // Team/person responsible
  documentation?: string;              // Link to detailed docs
  migrationGuide?: string;             // Upgrade instructions
  deprecationDate?: ISO8601;           // When schema becomes deprecated
  successorSchema?: string;            // Next version schema ID
};
```

### TokenMetadata
```typescript
type TokenMetadata = {
  category: string;                    // Token grouping
  usage: string[];                     // Intended use cases
  platforms: string[];                // Supported platforms
  accessibility: {                    // WCAG compliance info
    contrastRatio?: number;
    minimumSize?: string;
    focusable?: boolean;
  };
  brand: {                            // Brand compliance info
    approved: boolean;
    approvalDate?: ISO8601;
    approver?: string;
  };
};
```

### ViolationLocation
```typescript
type ViolationLocation = {
  filePath: string;                   // File where violation found
  lineNumber?: number;                // Line number if applicable
  component?: string;                 // Component name if applicable
  property?: string;                  // CSS property or token usage
  context: string;                    // Additional context info
};
```

## Data Flow

1. **Schema Definition**: Design system maintainers create `TokenSchema` with `ValidationRule` entities
2. **Token Creation**: Developers create `DesignToken` entities that reference appropriate schemas
3. **Validation**: System validates tokens against schema rules, creating `SchemaViolation` entities for issues
4. **Reporting**: `ComplianceReport` entities aggregate violations for review and tracking
5. **Remediation**: Developers resolve violations, updating token values or requesting schema changes

## Storage Considerations

- **File-based storage**: Schemas and tokens stored as JSON files in version control
- **Build-time processing**: Validation occurs during build process, not runtime
- **Caching strategy**: Compiled schemas and validation results cached for performance
- **Version control**: All schema and token changes tracked through Git history