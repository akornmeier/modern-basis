import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const mockSchemas = [
  {
    id: '1',
    name: 'Primary Color Schema',
    version: '1.0.0',
    type: 'color',
    rules: [
      {
        type: 'wcag_contrast',
        severity: 'error',
        config: { min_ratio: 4.5 }
      }
    ],
    created_at: '2025-09-26T10:00:00Z',
    updated_at: '2025-09-26T10:00:00Z'
  },
  {
    id: '2',
    name: 'Spacing Schema',
    version: '1.0.0',
    type: 'spacing',
    rules: [
      {
        type: 'unit_consistency',
        severity: 'warning',
        config: { allowed_units: ['px', 'rem'] }
      }
    ],
    created_at: '2025-09-26T10:00:00Z',
    updated_at: '2025-09-26T10:00:00Z'
  }
];

const BASE_URL = 'http://localhost:3000';

const handlers = [
  http.get(`${BASE_URL}/schemas`, ({ request }) => {
    const url = new URL(request.url);
    const type = url.searchParams.get('type');
    const page = Number(url.searchParams.get('page')) || 1;
    const perPage = Number(url.searchParams.get('per_page')) || 10;

    let filteredSchemas = mockSchemas;
    if (type) {
      filteredSchemas = mockSchemas.filter(schema => schema.type === type);
    }

    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedSchemas = filteredSchemas.slice(startIndex, endIndex);

    return HttpResponse.json({
      schemas: paginatedSchemas,
      total: filteredSchemas.length,
      page,
      per_page: perPage
    });
  })
];

const server = setupServer(...handlers);

describe('GET /schemas endpoint', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should return list of schemas with correct structure', async () => {
    const response = await fetch(`${BASE_URL}/schemas`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('schemas');
    expect(data).toHaveProperty('total');
    expect(data).toHaveProperty('page');
    expect(data).toHaveProperty('per_page');
    expect(Array.isArray(data.schemas)).toBe(true);
    expect(data.total).toBe(2);
  });

  it('should return schemas with required fields', async () => {
    const response = await fetch(`${BASE_URL}/schemas`);
    const data = await response.json();

    expect(data.schemas).toHaveLength(2);

    data.schemas.forEach((schema: any) => {
      expect(schema).toHaveProperty('id');
      expect(schema).toHaveProperty('name');
      expect(schema).toHaveProperty('version');
      expect(schema).toHaveProperty('type');
      expect(schema).toHaveProperty('rules');
      expect(schema).toHaveProperty('created_at');
      expect(schema).toHaveProperty('updated_at');
      expect(Array.isArray(schema.rules)).toBe(true);
    });
  });

  it('should support pagination', async () => {
    const response = await fetch(`${BASE_URL}/schemas?page=1&per_page=1`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.schemas).toHaveLength(1);
    expect(data.page).toBe(1);
    expect(data.per_page).toBe(1);
    expect(data.total).toBe(2);
  });

  it('should support filtering by type', async () => {
    const response = await fetch(`${BASE_URL}/schemas?type=color`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.schemas).toHaveLength(1);
    expect(data.schemas[0].type).toBe('color');
    expect(data.total).toBe(1);
  });

  it('should return empty array for non-existent type', async () => {
    const response = await fetch(`${BASE_URL}/schemas?type=nonexistent`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.schemas).toHaveLength(0);
    expect(data.total).toBe(0);
  });

  it('should validate schema rule structure', async () => {
    const response = await fetch(`${BASE_URL}/schemas`);
    const data = await response.json();

    data.schemas.forEach((schema: any) => {
      schema.rules.forEach((rule: any) => {
        expect(rule).toHaveProperty('type');
        expect(rule).toHaveProperty('severity');
        expect(rule).toHaveProperty('config');
        expect(['error', 'warning', 'info']).toContain(rule.severity);
      });
    });
  });

  it('should handle server errors gracefully', async () => {
    server.use(
      http.get(`${BASE_URL}/schemas`, () => {
        return HttpResponse.json(
          { error: 'Internal server error' },
          { status: 500 }
        );
      })
    );

    const response = await fetch(`${BASE_URL}/schemas`);
    expect(response.status).toBe(500);

    const data = await response.json();
    expect(data).toHaveProperty('error');
  });
});