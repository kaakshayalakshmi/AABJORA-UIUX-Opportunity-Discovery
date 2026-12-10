import { describe, expect, it, vi } from 'vitest';
import { fetchJobicyPages } from '../../server/jobicy-feed.mjs';

describe('Jobicy feed traversal', () => {
  it('follows cursors in sequence, removes duplicates and stops at the last page', async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ jobs: [{ id: 1 }], hasMore: true, nextCursor: 'next page' }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ jobs: [{ id: 1 }, { id: 2 }], hasMore: false, nextCursor: null }) });
    const result = await fetchJobicyPages(fetcher);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(fetcher.mock.calls[1][0]).toContain('cursor=next+page');
    expect(result.jobs.map((job) => job.id)).toEqual([1, 2]);
    expect(result.hasMore).toBe(false);
  });
  it('does not turn an upstream failure into fictional results', async () => {
    await expect(fetchJobicyPages(async () => ({ ok: false }))).rejects.toThrow();
  });
});
