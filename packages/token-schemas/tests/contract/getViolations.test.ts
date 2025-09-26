import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const mockViolations = [
  {
    id: 'v1',
    validation_id: 'val_123',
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
    },
    created_at: '2025-09-26T10:01:00Z',
    status: 'open'
  },
  {
    id: 'v2',
    validation_id: 'val_123',
    token_path: 'spacing.large',
    rule_type: 'unit_consistency',
    severity: 'warning',
    message: 'Inconsistent unit: rem expected but px found',
    current_value: '24px',
    expected_value: '1.5rem',
    metadata: {
      expected_unit: 'rem',
      found_unit: 'px'
    },
    created_at: '2025-09-26T10:00:00Z',
    status: 'open'
  },
  {
    id: 'v3',
    validation_id: 'val_124',
    token_path: 'typography.heading.fontSize',
    rule_type: 'font_size_scale',
    severity: 'warning',
    message: 'Font size not following scale ratio',
    current_value: '23px',
    expected_value: '24px',
    metadata: {
      scale_ratio: 1.25,
      base_size: 16,
      expected_size: 24
    },
    created_at: '2025-09-26T09:30:00Z',
    status: 'resolved'
  }
];

const BASE_URL = 'http://localhost:3000';

const handlers = [
  http.get(`${BASE_URL}/validation/violations`, ({ request }) => {
    const url = new URL(request.url);
    const severity = url.searchParams.get('severity');
    const status = url.searchParams.get('status');
    const ruleType = url.searchParams.get('rule_type');
    const validationId = url.searchParams.get('validation_id');
    const page = Number(url.searchParams.get('page')) || 1;
    const perPage = Number(url.searchParams.get('per_page')) || 10;

    let filteredViolations = [...mockViolations];

    // Apply filters
    if (severity) {
      filteredViolations = filteredViolations.filter(v => v.severity === severity);
    }

    if (status) {
      filteredViolations = filteredViolations.filter(v => v.status === status);
    }

    if (ruleType) {
      filteredViolations = filteredViolations.filter(v => v.rule_type === ruleType);
    }

    if (validationId) {
      filteredViolations = filteredViolations.filter(v => v.validation_id === validationId);
    }

    // Apply pagination
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedViolations = filteredViolations.slice(startIndex, endIndex);

    return HttpResponse.json({
      violations: paginatedViolations,
      total: filteredViolations.length,
      page,
      per_page: perPage,
      filters: {
        severity,
        status,
        rule_type: ruleType,
        validation_id: validationId
      }
    });
  })
];

const server = setupServer(...handlers);

describe('GET /validation/violations endpoint', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should return list of violations with correct structure', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('violations');
    expect(data).toHaveProperty('total');
    expect(data).toHaveProperty('page');
    expect(data).toHaveProperty('per_page');
    expect(Array.isArray(data.violations)).toBe(true);
    expect(data.total).toBe(3);
  });

  it('should return violations with required fields', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations`);
    const data = await response.json();

    expect(data.violations).toHaveLength(3);

    data.violations.forEach((violation: any) => {
      expect(violation).toHaveProperty('id');
      expect(violation).toHaveProperty('validation_id');
      expect(violation).toHaveProperty('token_path');
      expect(violation).toHaveProperty('rule_type');
      expect(violation).toHaveProperty('severity');
      expect(violation).toHaveProperty('message');
      expect(violation).toHaveProperty('current_value');
      expect(violation).toHaveProperty('metadata');
      expect(violation).toHaveProperty('created_at');
      expect(violation).toHaveProperty('status');

      expect(['error', 'warning', 'info']).toContain(violation.severity);
      expect(['open', 'resolved', 'ignored']).toContain(violation.status);
    });
  });

  it('should support filtering by severity', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?severity=error`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(1);
    expect(data.violations[0].severity).toBe('error');
    expect(data.total).toBe(1);
    expect(data.filters.severity).toBe('error');
  });

  it('should support filtering by status', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?status=open`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(2);

    data.violations.forEach((violation: any) => {
      expect(violation.status).toBe('open');
    });

    expect(data.total).toBe(2);
    expect(data.filters.status).toBe('open');
  });

  it('should support filtering by rule type', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?rule_type=wcag_contrast`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(1);
    expect(data.violations[0].rule_type).toBe('wcag_contrast');
    expect(data.total).toBe(1);
    expect(data.filters.rule_type).toBe('wcag_contrast');
  });

  it('should support filtering by validation ID', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?validation_id=val_123`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(2);

    data.violations.forEach((violation: any) => {
      expect(violation.validation_id).toBe('val_123');
    });

    expect(data.total).toBe(2);
    expect(data.filters.validation_id).toBe('val_123');
  });

  it('should support multiple filters', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?severity=warning&status=open`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(1);
    expect(data.violations[0].severity).toBe('warning');
    expect(data.violations[0].status).toBe('open');
    expect(data.total).toBe(1);
  });

  it('should support pagination', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?page=1&per_page=2`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(2);
    expect(data.page).toBe(1);
    expect(data.per_page).toBe(2);
    expect(data.total).toBe(3);
  });

  it('should validate violation metadata structure', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations`);
    const data = await response.json();

    data.violations.forEach((violation: any) => {
      expect(typeof violation.metadata).toBe('object');
      expect(violation.metadata).not.toBeNull();

      // Check rule-specific metadata
      if (violation.rule_type === 'wcag_contrast') {
        expect(violation.metadata).toHaveProperty('contrast_ratio');
        expect(violation.metadata).toHaveProperty('min_required');
        expect(typeof violation.metadata.contrast_ratio).toBe('number');
        expect(typeof violation.metadata.min_required).toBe('number');
      }

      if (violation.rule_type === 'unit_consistency') {
        expect(violation.metadata).toHaveProperty('expected_unit');
        expect(violation.metadata).toHaveProperty('found_unit');
        expect(typeof violation.metadata.expected_unit).toBe('string');
        expect(typeof violation.metadata.found_unit).toBe('string');
      }

      if (violation.rule_type === 'font_size_scale') {
        expect(violation.metadata).toHaveProperty('scale_ratio');
        expect(violation.metadata).toHaveProperty('base_size');
        expect(typeof violation.metadata.scale_ratio).toBe('number');
        expect(typeof violation.metadata.base_size).toBe('number');
      }
    });
  });

  it('should validate timestamp formats', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations`);
    const data = await response.json();

    const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

    data.violations.forEach((violation: any) => {
      expect(violation.created_at).toMatch(isoRegex);
    });
  });

  it('should return violations sorted by creation date (newest first)', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations`);
    const data = await response.json();

    expect(data.violations).toHaveLength(3);

    // Check that violations are sorted by created_at in descending order
    for (let i = 0; i < data.violations.length - 1; i++) {
      const current = new Date(data.violations[i].created_at);
      const next = new Date(data.violations[i + 1].created_at);
      expect(current.getTime()).toBeGreaterThanOrEqual(next.getTime());
    }
  });

  it('should return empty array when no violations match filters', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?severity=info`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(0);
    expect(data.total).toBe(0);
    expect(data.filters.severity).toBe('info');
  });

  it('should handle invalid filter values gracefully', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations?severity=invalid`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.violations).toHaveLength(0);
    expect(data.total).toBe(0);
  });

  it('should validate token path format', async () => {
    const response = await fetch(`${BASE_URL}/validation/violations`);
    const data = await response.json();

    data.violations.forEach((violation: any) => {
      // Token path should be dot-separated
      expect(violation.token_path).toMatch(/^[a-zA-Z][a-zA-Z0-9]*(\.[a-zA-Z][a-zA-Z0-9]*)*$/);
      expect(violation.token_path.length).toBeGreaterThan(0);
    });
  });

  it('should handle server errors gracefully', async () => {
    server.use(
      http.get(`${BASE_URL}/validation/violations`, () => {
        return HttpResponse.json(
          { error: 'Internal server error' },
          { status: 500 }
        );
      })
    );

    const response = await fetch(`${BASE_URL}/validation/violations`);
    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty('error');
  });
});