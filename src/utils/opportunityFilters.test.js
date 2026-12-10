import { describe, expect, it } from 'vitest';
import { opportunities } from '../data/opportunities';
import { defaultFilters, filterOpportunities } from './opportunityFilters';

describe('filterOpportunities', () => {
  it('compares disclosed ranges only within the chosen currency and pay period', () => {
    const sample = [
      { ...opportunities[0], id: 'usd', compensationMin: 1000, compensationMax: 2000, compensationCurrency: 'USD', compensationPeriod: 'monthly' },
      { ...opportunities[0], id: 'inr', compensationMin: 1000, compensationMax: 2000, compensationCurrency: 'INR', compensationPeriod: 'monthly' },
      { ...opportunities[0], id: 'unknown', compensationMin: null, compensationMax: null, compensationCurrency: null, compensationPeriod: null },
    ];
    const result = filterOpportunities(sample, { ...defaultFilters, currency: 'USD', period: 'monthly', minimumCompensation: '1500' });
    expect(result.map((item) => item.id)).toEqual(['usd']);
  });
  it('matches skills and company names without case sensitivity', () => {
    const results = filterOpportunities(opportunities, { ...defaultFilters, query: 'react' });
    expect(results.map((item) => item.id)).toContain('fe-001');
  });

  it('keeps undisclosed compensation out of paid-only and compensation range results', () => {
    const paid = filterOpportunities(opportunities, { ...defaultFilters, paidOnly: true });
    expect(paid.some((item) => item.id === 'cs-007')).toBe(false);
    const ranged = filterOpportunities(opportunities, { ...defaultFilters, minimumCompensation: '1' });
    expect(ranged.some((item) => item.id === 'cs-007')).toBe(false);
  });

  it('combines listing type and work-mode filters', () => {
    const results = filterOpportunities(opportunities, { ...defaultFilters, workMode: 'Remote' }, 'internships');
    expect(results).toHaveLength(2);
    expect(results.every((item) => item.type === 'Internship' && item.workMode === 'Remote')).toBe(true);
  });
});
