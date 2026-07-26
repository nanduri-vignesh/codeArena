import request from 'supertest';
import app from '../app.js';
import { clearCache, getCacheEntry, setCacheEntry } from '../services/cacheService.js';

describe('Production backend smoke tests', () => {
  beforeEach(() => {
    clearCache();
  });

  it('returns system health metadata', async () => {
    const response = await request(app).get('/api/v1/system/health');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('uptime');
    expect(response.body.data).toHaveProperty('services');
  });

  it('caches values with a fallback in-memory store', async () => {
    setCacheEntry('test-key', { ok: true }, 30);

    const cached = getCacheEntry('test-key');
    expect(cached).toEqual({ ok: true });
  });
});
