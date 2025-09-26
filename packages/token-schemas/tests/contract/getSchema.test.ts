import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const mockSchema = {
  id: '1',
  name: 'Primary Color Schema',
  version: '1.0.0',
  type: 'color',
  description: 'Primary color palette validation schema with WCAG compliance',
  rules: [
    {
      type: 'wcag_contrast',
      severity: 'error',
      config: {
        min_ratio: 4.5,
        check_background: true
      }
    },
    {
      type: 'brand_compliance',
      severity: 'warning',
      config: {
        primary_colors: ['#007bff', '#6c757d'],
        tolerance: 5
      }
    }
  ],
  created_at: '2025-09-26T10:00:00Z',
  updated_at: '2025-09-26T10:00:00Z',
  created_by: 'user123',
  tags: ['wcag', 'accessibility', 'brand'],
  is_active: true
};

const BASE_URL = 'http://localhost:3000';

const handlers = [
  http.get(`${BASE_URL}/schemas/:id`, ({ params }) => {
    const { id } = params;

    // Simulate different scenarios based on ID
    switch (id) {
      case '1':
        return HttpResponse.json(mockSchema);

      case '999':
        return HttpResponse.json(
          { error: 'Schema not found', id },
          { status: 404 }
        );

      case 'invalid':
        return HttpResponse.json(
          { error: 'Invalid schema ID format', id },
          { status: 400 }
        );

      case 'server-error':
        return HttpResponse.json(
          { error: 'Internal server error' },
          { status: 500 }
        );

      default:
        return HttpResponse.json(
          { error: 'Schema not found', id },
          { status: 404 }
        );
    }
  })
];

const server = setupServer(...handlers);

describe('GET /schemas/{id} endpoint', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should return schema with correct structure', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('name');
    expect(data).toHaveProperty('version');
    expect(data).toHaveProperty('type');
    expect(data).toHaveProperty('rules');
    expect(data).toHaveProperty('created_at');
    expect(data).toHaveProperty('updated_at');
    expect(Array.isArray(data.rules)).toBe(true);
  });

  it('should return complete schema data', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    expect(data.id).toBe('1');
    expect(data.name).toBe('Primary Color Schema');
    expect(data.version).toBe('1.0.0');
    expect(data.type).toBe('color');
    expect(data.description).toBe('Primary color palette validation schema with WCAG compliance');
    expect(data.is_active).toBe(true);
    expect(Array.isArray(data.tags)).toBe(true);
    expect(data.tags).toContain('wcag');
  });

  it('should return properly structured rules', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    expect(data.rules).toHaveLength(2);

    data.rules.forEach((rule: any) => {
      expect(rule).toHaveProperty('type');
      expect(rule).toHaveProperty('severity');
      expect(rule).toHaveProperty('config');
      expect(['error', 'warning', 'info']).toContain(rule.severity);
      expect(typeof rule.config).toBe('object');
    });

    // Verify specific rule configurations
    const wcagRule = data.rules.find((rule: any) => rule.type === 'wcag_contrast');
    expect(wcagRule).toBeDefined();
    expect(wcagRule.config.min_ratio).toBe(4.5);
    expect(wcagRule.config.check_background).toBe(true);

    const brandRule = data.rules.find((rule: any) => rule.type === 'brand_compliance');
    expect(brandRule).toBeDefined();
    expect(Array.isArray(brandRule.config.primary_colors)).toBe(true);
    expect(brandRule.config.tolerance).toBe(5);
  });

  it('should return 404 for non-existent schema', async () => {
    const response = await fetch(`${BASE_URL}/schemas/999`);

    expect(response.status).toBe(404);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.error).toBe('Schema not found');
    expect(data.id).toBe('999');
  });

  it('should return 400 for invalid schema ID format', async () => {
    const response = await fetch(`${BASE_URL}/schemas/invalid`);

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.error).toBe('Invalid schema ID format');
    expect(data.id).toBe('invalid');
  });

  it('should validate timestamp formats', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    // ISO 8601 timestamp validation
    const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
    expect(data.created_at).toMatch(isoRegex);
    expect(data.updated_at).toMatch(isoRegex);

    // Ensure created_at is before or equal to updated_at
    const createdDate = new Date(data.created_at);
    const updatedDate = new Date(data.updated_at);
    expect(createdDate.getTime()).toBeLessThanOrEqual(updatedDate.getTime());
  });

  it('should validate rule type constraints', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    const validRuleTypes = [
      'wcag_contrast',
      'brand_compliance',
      'unit_consistency',
      'font_size_scale',
      'line_height_ratio',
      'color_palette_limit'
    ];

    data.rules.forEach((rule: any) => {
      expect(validRuleTypes).toContain(rule.type);
    });
  });

  it('should validate severity levels', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    const validSeverities = ['error', 'warning', 'info'];

    data.rules.forEach((rule: any) => {
      expect(validSeverities).toContain(rule.severity);
    });
  });

  it('should include optional metadata fields', async () => {
    const response = await fetch(`${BASE_URL}/schemas/1`);
    const data = await response.json();

    // Optional fields that should be present if available
    if (data.description) {
      expect(typeof data.description).toBe('string');
      expect(data.description.length).toBeGreaterThan(0);
    }

    if (data.created_by) {
      expect(typeof data.created_by).toBe('string');
    }

    if (data.tags) {
      expect(Array.isArray(data.tags)).toBe(true);
    }

    if (data.is_active !== undefined) {
      expect(typeof data.is_active).toBe('boolean');
    }
  });

  it('should handle server errors gracefully', async () => {
    const response = await fetch(`${BASE_URL}/schemas/server-error`);

    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.error).toBe('Internal server error');
  });

  it('should support different schema types', async () => {
    // Test with color schema (current mock)
    const colorResponse = await fetch(`${BASE_URL}/schemas/1`);
    const colorData = await colorResponse.json();
    expect(colorData.type).toBe('color');

    // Verify type-specific rule configurations
    if (colorData.type === 'color') {
      const hasColorRules = colorData.rules.some((rule: any) =>
        ['wcag_contrast', 'brand_compliance', 'color_palette_limit'].includes(rule.type)
      );
      expect(hasColorRules).toBe(true);
    }
  });
});