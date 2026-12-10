import { describe, expect, it } from 'vitest';
import { mapJobicy } from './jobicy';

describe('Jobicy listing normalization', () => {
  it('keeps the source link, eligibility, currency and period without inventing missing details', () => {
    const result = mapJobicy({ id: 123, jobTitle: 'Engineer', companyName: 'Example', url: 'https://jobicy.com/jobs/123-engineer', jobGeo: 'India', jobType: ['Full-Time'], jobDescription: '<p>Build &amp; learn</p>', salaryMin: 50000, salaryCurrency: 'USD', salaryPeriod: 'yearly' }, '2026-12-07T00:00:00Z');
    expect(result.sourceUrl).toBe('https://jobicy.com/jobs/123-engineer');
    expect(result.location).toBe('India');
    expect(result.compensationLabel).toBe('USD 50,000 / yearly');
    expect(result.compensation).toBeNull();
    expect(result.description).toBe('Build & learn');
    expect(result.deadline).toBeNull();
  });
  it('rejects listings without a trusted original URL', () => {
    expect(mapJobicy({ id: 1, jobTitle: 'Role', companyName: 'Company', url: 'https://example.com/job' })).toBeNull();
  });
});
