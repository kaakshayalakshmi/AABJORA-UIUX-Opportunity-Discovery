export async function fetchJobicyPages(fetchImpl = fetch) {
  const jobs = new Map();
  let cursor = null;
  let hasMore = false;
  for (let page = 0; page < 5; page += 1) {
    const params = new URLSearchParams({ count: '100' });
    if (cursor) params.set('cursor', cursor);
    const response = await fetchImpl(`https://jobicy.com/api/jobs?${params}`, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error('The source is temporarily unavailable.');
    const data = await response.json();
    if (!Array.isArray(data.jobs)) throw new Error('The source returned an invalid response.');
    data.jobs.forEach((job) => jobs.set(job.id, job));
    cursor = data.nextCursor;
    hasMore = Boolean(data.hasMore && cursor);
    if (!hasMore) break;
  }
  return { jobs: [...jobs.values()], fetchedAt: new Date().toISOString(), hasMore };
}
