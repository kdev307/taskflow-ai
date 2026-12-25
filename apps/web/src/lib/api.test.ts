import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiClient, ApiError } from '@/lib/api';

function mockResponse(status: number, body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe('apiClient', () => {
  it('returns the data from the response envelope', async () => {
    mockResponse(200, { data: [{ id: '1' }], meta: { timestamp: 'now' } });

    await expect(apiClient.get('/api/projects')).resolves.toEqual([{ id: '1' }]);
  });

  it('sends the method and JSON body', async () => {
    const fetchMock = mockResponse(200, { data: {}, meta: {} });

    await apiClient.patch('/api/tasks/1/status', { status: 'COMPLETED' });

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/tasks\/1\/status$/),
      expect.objectContaining({ method: 'PATCH', body: '{"status":"COMPLETED"}' }),
    );
  });

  it('throws an ApiError with field details on failure', async () => {
    const details = [{ field: 'name', message: 'Project name is required' }];
    mockResponse(400, { error: { statusCode: 400, message: 'Validation failed', details } });

    const error = await apiClient.post('/api/projects', {}).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ statusCode: 400, message: 'Validation failed', details });
  });
});
