import { describe, expect, it } from 'vitest';
import { normalizeSpringOpportunity, unpackOpportunityPage } from './opportunityNormalizer';

describe('Spring opportunity normalization', () => {
  it('normalizes a Spring Page record without fabricating compensation', () => {
    const [raw] = unpackOpportunityPage({ content: [{ id: 42, title: 'UI Intern', company: { name: 'Example Co.' }, location: 'Bengaluru', type: 'Internship', category: { name: 'Design' }, compensationMin: 15000, compensationCurrency: 'INR', compensationPeriod: 'monthly', skills: ['Figma', 'UX Research'], deadline: '2027-01-12' }] });
    const result = normalizeSpringOpportunity(raw);
    expect(result).toMatchObject({ id: '42', company: 'Example Co.', category: 'Design', compensationLabel: 'INR 15,000 / monthly', status: 'Open' });
    expect(result.skills).toEqual(['Figma', 'UX Research']);
  });

  it('returns null when an API record has no stable ID or title', () => {
    expect(normalizeSpringOpportunity({ company: 'Example' })).toBeNull();
  });
});
