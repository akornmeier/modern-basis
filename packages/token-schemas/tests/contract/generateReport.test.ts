import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const validReportRequest = {
  validation_ids: ['val_123', 'val_124'],
  format: 'json',
  options: {
    include_metadata: true,
    group_by_severity: true,
    include_resolved: false
  }
};

const generatedReport = {
  id: 'report_456',
  title: 'Token Validation Report',
  generated_at: '2025-09-26T10:00:00Z',
  format: 'json',
  summary: {
    total_validations: 2,
    total_violations: 3,
    errors: 1,
    warnings: 2,
    resolved: 0,
    compliance_score: 75.5
  },
  validations: [
    {
      id: 'val_123',
      schema_name: 'Primary Color Schema',
      schema_version: '1.0.0',
      validated_at: '2025-09-26T09:30:00Z',
      violations: [
        {
          id: 'v1',
          token_path: 'colors.primary',
          rule_type: 'wcag_contrast',
          severity: 'error',
          message: 'Insufficient contrast ratio',
          status: 'open'
        },
        {
          id: 'v2',
          token_path: 'spacing.large',
          rule_type: 'unit_consistency',
          severity: 'warning',
          message: 'Inconsistent unit usage',
          status: 'open'
        }
      ]
    },
    {
      id: 'val_124',
      schema_name: 'Typography Schema',
      schema_version: '1.0.0',
      validated_at: '2025-09-26T09:45:00Z',
      violations: [
        {
          id: 'v3',
          token_path: 'typography.heading.fontSize',
          rule_type: 'font_size_scale',
          severity: 'warning',
          message: 'Font size not following scale ratio',
          status: 'open'
        }
      ]
    }
  ],
  metadata: {
    generated_by: 'system',
    filters_applied: {
      include_resolved: false,
      group_by_severity: true
    },
    schemas_analyzed: [
      'Primary Color Schema v1.0.0',
      'Typography Schema v1.0.0'
    ]
  }
};

const csvReport = {
  id: 'report_457',
  title: 'Token Validation Report',
  generated_at: '2025-09-26T10:00:00Z',
  format: 'csv',
  download_url: '/reports/report_457/download',
  expires_at: '2025-09-27T10:00:00Z',
  summary: {
    total_validations: 2,
    total_violations: 3,
    errors: 1,
    warnings: 2,
    resolved: 0,
    compliance_score: 75.5
  }
};

const BASE_URL = 'http://localhost:3000';

const handlers = [
  http.post(`${BASE_URL}/reports`, async ({ request }) => {
    const body = await request.json() as any;

    // Validate required fields
    if (!body.validation_ids || !Array.isArray(body.validation_ids)) {
      return HttpResponse.json(
        { error: 'Validation IDs must be an array', field: 'validation_ids' },
        { status: 400 }
      );
    }

    if (body.validation_ids.length === 0) {
      return HttpResponse.json(
        { error: 'At least one validation ID is required', field: 'validation_ids' },
        { status: 400 }
      );
    }

    if (!body.format) {
      return HttpResponse.json(
        { error: 'Format is required', field: 'format' },
        { status: 400 }
      );
    }

    // Validate format
    const validFormats = ['json', 'csv', 'pdf', 'html'];
    if (!validFormats.includes(body.format)) {
      return HttpResponse.json(
        { error: 'Invalid format', field: 'format', valid_formats: validFormats },
        { status: 400 }
      );
    }

    // Simulate validation not found
    if (body.validation_ids.includes('nonexistent')) {
      return HttpResponse.json(
        { error: 'One or more validation IDs not found', invalid_ids: ['nonexistent'] },
        { status: 404 }
      );
    }

    // Return appropriate response based on format and options
    if (body.format === 'csv') {
      return HttpResponse.json(csvReport, { status: 201 });
    }

    // Create response based on options
    let response = { ...generatedReport };

    // Handle include_metadata option
    if (body.options && body.options.include_metadata === false) {
      delete response.metadata;
    }

    return HttpResponse.json(response, { status: 201 });
  })
];

const server = setupServer(...handlers);

describe('POST /reports endpoint', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should generate report with valid payload', async () => {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('generated_at');
    expect(data).toHaveProperty('format');
    expect(data).toHaveProperty('summary');
    expect(data).toHaveProperty('validations');

    expect(data.format).toBe('json');
    expect(Array.isArray(data.validations)).toBe(true);
  });

  it('should return summary with correct statistics', async () => {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    const data = await response.json();

    expect(data.summary).toHaveProperty('total_validations');
    expect(data.summary).toHaveProperty('total_violations');
    expect(data.summary).toHaveProperty('errors');
    expect(data.summary).toHaveProperty('warnings');
    expect(data.summary).toHaveProperty('resolved');
    expect(data.summary).toHaveProperty('compliance_score');

    expect(data.summary.total_validations).toBe(2);
    expect(data.summary.total_violations).toBe(3);
    expect(data.summary.errors).toBe(1);
    expect(data.summary.warnings).toBe(2);
    expect(typeof data.summary.compliance_score).toBe('number');
  });

  it('should include validation details with violations', async () => {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    const data = await response.json();

    expect(data.validations).toHaveLength(2);

    data.validations.forEach((validation: any) => {
      expect(validation).toHaveProperty('id');
      expect(validation).toHaveProperty('schema_name');
      expect(validation).toHaveProperty('schema_version');
      expect(validation).toHaveProperty('validated_at');
      expect(validation).toHaveProperty('violations');
      expect(Array.isArray(validation.violations)).toBe(true);

      validation.violations.forEach((violation: any) => {
        expect(violation).toHaveProperty('id');
        expect(violation).toHaveProperty('token_path');
        expect(violation).toHaveProperty('rule_type');
        expect(violation).toHaveProperty('severity');
        expect(violation).toHaveProperty('message');
        expect(violation).toHaveProperty('status');
      });
    });
  });

  it('should generate CSV format report', async () => {
    const csvRequest = {
      ...validReportRequest,
      format: 'csv'
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(csvRequest)
    });

    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data.format).toBe('csv');
    expect(data).toHaveProperty('download_url');
    expect(data).toHaveProperty('expires_at');
    expect(data).toHaveProperty('summary');

    // CSV format should not include raw validation data
    expect(data).not.toHaveProperty('validations');
  });

  it('should validate report generation options', async () => {
    const optionsRequest = {
      validation_ids: ['val_123'],
      format: 'json',
      options: {
        include_metadata: false,
        group_by_severity: false,
        include_resolved: true,
        date_range: {
          start: '2025-09-20T00:00:00Z',
          end: '2025-09-26T23:59:59Z'
        }
      }
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(optionsRequest)
    });

    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data).toHaveProperty('summary');

    // When include_metadata is false, metadata should not be included
    if (optionsRequest.options.include_metadata === false) {
      expect(data).not.toHaveProperty('metadata');
    }
  });

  it('should return 400 when validation_ids is missing', async () => {
    const invalidRequest = {
      format: 'json'
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidRequest)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('validation_ids');
  });

  it('should return 400 when validation_ids is empty array', async () => {
    const invalidRequest = {
      validation_ids: [],
      format: 'json'
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidRequest)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('validation_ids');
  });

  it('should return 400 when format is missing', async () => {
    const invalidRequest = {
      validation_ids: ['val_123']
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidRequest)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('format');
  });

  it('should return 400 when format is invalid', async () => {
    const invalidRequest = {
      validation_ids: ['val_123'],
      format: 'invalid'
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidRequest)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('format');
    expect(data).toHaveProperty('valid_formats');
    expect(Array.isArray(data.valid_formats)).toBe(true);
  });

  it('should return 404 when validation IDs do not exist', async () => {
    const invalidRequest = {
      validation_ids: ['val_123', 'nonexistent'],
      format: 'json'
    };

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidRequest)
    });

    expect(response.status).toBe(404);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data).toHaveProperty('invalid_ids');
    expect(Array.isArray(data.invalid_ids)).toBe(true);
    expect(data.invalid_ids).toContain('nonexistent');
  });

  it('should validate timestamp formats in response', async () => {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    const data = await response.json();

    const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
    expect(data.generated_at).toMatch(isoRegex);

    data.validations.forEach((validation: any) => {
      expect(validation.validated_at).toMatch(isoRegex);
    });
  });

  it('should include metadata when requested', async () => {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    const data = await response.json();

    expect(data).toHaveProperty('metadata');
    expect(data.metadata).toHaveProperty('generated_by');
    expect(data.metadata).toHaveProperty('filters_applied');
    expect(data.metadata).toHaveProperty('schemas_analyzed');
    expect(Array.isArray(data.metadata.schemas_analyzed)).toBe(true);
  });

  it('should calculate compliance score correctly', async () => {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    const data = await response.json();

    const complianceScore = data.summary.compliance_score;
    expect(typeof complianceScore).toBe('number');
    expect(complianceScore).toBeGreaterThanOrEqual(0);
    expect(complianceScore).toBeLessThanOrEqual(100);

    // Basic validation that score makes sense relative to violations
    if (data.summary.total_violations === 0) {
      expect(complianceScore).toBe(100);
    }
  });

  it('should handle server errors gracefully', async () => {
    server.use(
      http.post(`${BASE_URL}/reports`, () => {
        return HttpResponse.json(
          { error: 'Internal server error' },
          { status: 500 }
        );
      })
    );

    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validReportRequest)
    });

    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty('error');
  });
});