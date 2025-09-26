import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const validSchemaPayload = {
  name: 'Brand Color Schema',
  version: '1.0.0',
  type: 'color',
  rules: [
    {
      type: 'wcag_contrast',
      severity: 'error',
      config: { min_ratio: 4.5 }
    },
    {
      type: 'brand_compliance',
      severity: 'warning',
      config: {
        primary_colors: ['#007bff', '#6c757d'],
        tolerance: 5
      }
    }
  ]
};

const createdSchema = {
  id: '3',
  ...validSchemaPayload,
  created_at: '2025-09-26T10:00:00Z',
  updated_at: '2025-09-26T10:00:00Z'
};

const BASE_URL = 'http://localhost:3000';

const handlers = [
  http.post(`${BASE_URL}/schemas`, async ({ request }) => {
    const body = await request.json() as any;

    // Simulate validation errors
    if (!body.name) {
      return HttpResponse.json(
        { error: 'Name is required', field: 'name' },
        { status: 400 }
      );
    }

    if (!body.type) {
      return HttpResponse.json(
        { error: 'Type is required', field: 'type' },
        { status: 400 }
      );
    }

    if (!body.rules || !Array.isArray(body.rules)) {
      return HttpResponse.json(
        { error: 'Rules must be an array', field: 'rules' },
        { status: 400 }
      );
    }

    if (body.rules.length === 0) {
      return HttpResponse.json(
        { error: 'At least one rule is required', field: 'rules' },
        { status: 400 }
      );
    }

    // Validate rule structure
    for (const rule of body.rules) {
      if (!rule.type || !rule.severity || !rule.config) {
        return HttpResponse.json(
          { error: 'Invalid rule structure', field: 'rules' },
          { status: 400 }
        );
      }
    }

    // Simulate duplicate name conflict
    if (body.name === 'Duplicate Schema') {
      return HttpResponse.json(
        { error: 'Schema with this name already exists', field: 'name' },
        { status: 409 }
      );
    }

    // Success case - create response with provided data
    const response = {
      id: '3',
      ...body,
      created_at: '2025-09-26T10:00:00Z',
      updated_at: '2025-09-26T10:00:00Z'
    };
    return HttpResponse.json(response, { status: 201 });
  })
];

const server = setupServer(...handlers);

describe('POST /schemas endpoint', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should create schema with valid payload', async () => {
    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validSchemaPayload)
    });

    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data.name).toBe(validSchemaPayload.name);
    expect(data.type).toBe(validSchemaPayload.type);
    expect(data.version).toBe(validSchemaPayload.version);
    expect(data.rules).toEqual(validSchemaPayload.rules);
    expect(data).toHaveProperty('created_at');
    expect(data).toHaveProperty('updated_at');
  });

  it('should return 400 when name is missing', async () => {
    const invalidPayload = { ...validSchemaPayload };
    delete (invalidPayload as any).name;

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('name');
  });

  it('should return 400 when type is missing', async () => {
    const invalidPayload = { ...validSchemaPayload };
    delete (invalidPayload as any).type;

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('type');
  });

  it('should return 400 when rules is not an array', async () => {
    const invalidPayload = { ...validSchemaPayload, rules: 'not-an-array' };

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('rules');
  });

  it('should return 400 when rules array is empty', async () => {
    const invalidPayload = { ...validSchemaPayload, rules: [] };

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('rules');
  });

  it('should return 400 when rule structure is invalid', async () => {
    const invalidPayload = {
      ...validSchemaPayload,
      rules: [{ type: 'wcag_contrast' }] // Missing severity and config
    };

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload)
    });

    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('rules');
  });

  it('should return 409 when schema name already exists', async () => {
    const duplicatePayload = { ...validSchemaPayload, name: 'Duplicate Schema' };

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(duplicatePayload)
    });

    expect(response.status).toBe(409);

    const data = await response.json();
    expect(data).toHaveProperty('error');
    expect(data.field).toBe('name');
  });

  it('should validate complex rule configurations', async () => {
    const complexPayload = {
      name: 'Complex Schema',
      version: '2.0.0',
      type: 'typography',
      rules: [
        {
          type: 'font_size_scale',
          severity: 'error',
          config: {
            base_size: 16,
            scale_ratio: 1.25,
            min_size: 12,
            max_size: 48
          }
        },
        {
          type: 'line_height_ratio',
          severity: 'warning',
          config: {
            min_ratio: 1.2,
            max_ratio: 1.8
          }
        }
      ]
    };

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(complexPayload)
    });

    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data.rules).toHaveLength(2);
    expect(data.rules[0].config.base_size).toBe(16);
    expect(data.rules[1].config.min_ratio).toBe(1.2);
  });

  it('should handle server errors gracefully', async () => {
    server.use(
      http.post(`${BASE_URL}/schemas`, () => {
        return HttpResponse.json(
          { error: 'Internal server error' },
          { status: 500 }
        );
      })
    );

    const response = await fetch(`${BASE_URL}/schemas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validSchemaPayload)
    });

    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty('error');
  });
});