import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const validTokens = {
  colors: {
    primary: {
      value: '#007bff',
      type: 'color'
    },
    secondary: {
      value: '#6c757d',
      type: 'color'
    },
    text: {
      value: '#212529',
      type: 'color'
    }
  },
  spacing: {
    small: {
      value: '8px',
      type: 'dimension'
    },
    medium: {
      value: '16px',
      type: 'dimension'
    }
  }
};

const validationPayload = {
  tokens: validTokens,
  schema_id: '1',
  options: {
    strict_mode: false,
    include_warnings: true
  }
};

const validationResult = {
  valid: true,
  violations: [],
  summary: {
    total_tokens: 5,
    validated_tokens: 5,
    errors: 0,
    warnings: 0,
    passed: 5
  },
  schema_version: '1.0.0',
  validated_at: '2025-09-26T10:00:00Z'
};

const violationsResult = {
  valid: false,
  violations: [
    {
      id: 'v1',
      token_path: 'colors.primary',
      rule_type: 'wcag_contrast',
      severity: 'error',
      message: 'Insufficient contrast ratio: 3.2 (minimum: 4.5)',
      current_value: '#007bff',
      expected_value: null,
      metadata: {
        contrast_ratio: 3.2,
        min_required: 4.5,
        background_color: '#ffffff'
      }
    },
    {
      id: 'v2',
      token_path: 'spacing.large',
      rule_type: 'unit_consistency',
      severity: 'warning',
      message: 'Inconsistent unit: rem expected but px found',
      current_value: '24px',
      expected_value: '1.5rem',
      metadata: {
        expected_unit: 'rem',
        found_unit: 'px'
      }
    }
  ],
  summary: {
    total_tokens: 6,
    validated_tokens: 6,
    errors: 1,
    warnings: 1,
    passed: 4
  },
  schema_version: '1.0.0',
  validated_at: '2025-09-26T10:00:00Z'
};

const BASE_URL = 'http://localhost:3000';

const handlers = [
  http.post(`${BASE_URL}/validation/validate`, async ({ request }) => {
    const body = await request.json() as any;

    // Validate request structure
    if (!body.tokens) {
      return HttpResponse.json(
        { error: 'Tokens are required', field: 'tokens' },
        { status: 400 }
      );
    }

    if (!body.schema_id) {
      return HttpResponse.json(
        { error: 'Schema ID is required', field: 'schema_id' },
        { status: 400 }
      );
    }

    // Simulate schema not found
    if (body.schema_id === 'nonexistent') {
      return HttpResponse.json(
        { error: 'Schema not found', schema_id: body.schema_id },
        { status: 404 }
      );
    }

    // Simulate invalid token structure
    if (typeof body.tokens !== 'object' || Array.isArray(body.tokens)) {
      return HttpResponse.json(
        { error: 'Tokens must be an object', field: 'tokens' },
        { status: 400 }
      );
    }

    // Return violations for specific test cases
    if (body.schema_id === 'strict-schema' || body.tokens?.colors?.primary?.value === '#ff0000') {
      return HttpResponse.json(violationsResult);
    }

    // Success case - no violations
    return HttpResponse.json(validationResult);
  })
];

const server = setupServer(...handlers);

describe('POST /validation/validate endpoint', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should validate tokens successfully with no violations', async () => {
    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validationPayload)
    });

    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty('valid');
    expect(data).toHaveProperty('violations');
    expect(data).toHaveProperty('summary');
    expect(data).toHaveProperty('schema_version');
    expect(data).toHaveProperty('validated_at');

    expect(data.valid).toBe(true);
    expect(Array.isArray(data.violations)).toBe(true);
    expect(data.violations).toHaveLength(0);
  });

  it('should return validation summary with correct counts', async () => {
    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validationPayload)
    });

    const data = await response.json();

    expect(data.summary).toHaveProperty('total_tokens');
    expect(data.summary).toHaveProperty('validated_tokens');
    expect(data.summary).toHaveProperty('errors');
    expect(data.summary).toHaveProperty('warnings');
    expect(data.summary).toHaveProperty('passed');

    expect(data.summary.total_tokens).toBe(5);
    expect(data.summary.validated_tokens).toBe(5);
    expect(data.summary.errors).toBe(0);
    expect(data.summary.warnings).toBe(0);
    expect(data.summary.passed).toBe(5);
  });

  it('should return violations with detailed information', async () => {
    const violationPayload = {
      ...validationPayload,
      schema_id: 'strict-schema'
    };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(violationPayload)
    });

    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data.valid).toBe(false);
    expect(data.violations).toHaveLength(2);

    // Check first violation (error)
    const errorViolation = data.violations[0];
    expect(errorViolation).toHaveProperty('id');
    expect(errorViolation).toHaveProperty('token_path');
    expect(errorViolation).toHaveProperty('rule_type');
    expect(errorViolation).toHaveProperty('severity');
    expect(errorViolation).toHaveProperty('message');
    expect(errorViolation).toHaveProperty('current_value');
    expect(errorViolation).toHaveProperty('metadata');

    expect(errorViolation.severity).toBe('error');
    expect(errorViolation.rule_type).toBe('wcag_contrast');
    expect(errorViolation.token_path).toBe('colors.primary');

    // Check warning violation
    const warningViolation = data.violations[1];
    expect(warningViolation.severity).toBe('warning');
    expect(warningViolation.rule_type).toBe('unit_consistency');
  });

  it('should validate different token types', async () => {
    const multiTypePayload = {
      tokens: {
        colors: {
          brand: { value: '#007bff', type: 'color' }
        },
        typography: {
          heading: {
            value: { fontFamily: 'Arial', fontSize: '24px' },
            type: 'typography'
          }
        },
        spacing: {
          margin: { value: '16px', type: 'dimension' }
        }
      },
      schema_id: '1'
    };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(multiTypePayload)
    });

    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty('valid');
    expect(data).toHaveProperty('summary');
  });

  it('should return 400 when tokens are missing', async () => {
    const invalidPayload = { schema_id: '1' };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('tokens');
  });

  it('should return 400 when schema_id is missing', async () => {
    const invalidPayload = { tokens: validTokens };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('schema_id');
  });

  it('should return 404 when schema does not exist', async () => {
    const invalidPayload = {
      ...validationPayload,
      schema_id: 'nonexistent'
    };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(404);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.error).toBe('Schema not found');
  });

  it('should return 400 when tokens structure is invalid', async () => {
    const invalidPayload = {
      tokens: 'not-an-object',
      schema_id: '1'
    };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('tokens');
  });

  it('should handle validation options', async () => {
    const optionsPayload = {
      ...validationPayload,
      options: {
        strict_mode: true,
        include_warnings: false,
        fail_fast: true
      }
    };

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(optionsPayload)
    });

    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty('valid');
  });

  it('should validate timestamp format', async () => {
    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validationPayload)
    });

    const data = await response.json();

    // ISO 8601 timestamp validation
    const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
    expect(data.validated_at).toMatch(isoRegex);
  });

  it('should handle server errors gracefully', async () => {
    server.use(
      http.post(`${BASE_URL}/validation/validate`, () => {
        return HttpResponse.json(
          { error: 'Internal server error' },
          { status: 500 }
        );
      })
    );

    const response = await fetch(`${BASE_URL}/validation/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validationPayload)
    });

    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty('error');
  });
});