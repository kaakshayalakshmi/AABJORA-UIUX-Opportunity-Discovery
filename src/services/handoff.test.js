import { describe, expect, it } from 'vitest';
import { normalizeSpringOpportunity, unpackOpportunityPage } from './opportunityNormalizer';
import { applicationHandoff } from './applicationHandoff';

const record = { id: 7, title: 'Designer', company: 'Example', type: 'Internship', deadline: '2099-01-01' };

describe('opportunity integration safety', () => {
  it('preserves missing compensation as undisclosed', () => {
    const item = normalizeSpringOpportunity({ ...record, compensation: null });
    expect(item.compensationMin).toBeNull();
    expect(item.compensationLabel).toBe('Compensation not disclosed');
  });
  it.each(['Closed', 'Inactive', 'Expired'])('blocks %s opportunities', (status) => {
    expect(applicationHandoff(normalizeSpringOpportunity({ ...record, status }))).toBeNull();
  });
  it.each(['javascript:alert(1)', '//evil.example', 'https://user:pass@example.com'])('rejects unsafe external URL %s', (applicationUrl) => {
    expect(applicationHandoff(normalizeSpringOpportunity({ ...record, applicationUrl }))).toBeNull();
  });
  it('passes the required application fields', () => {
    const handoff = applicationHandoff(normalizeSpringOpportunity(record));
    const params = new URLSearchParams(handoff.href.split('?')[1]);
    expect(Object.fromEntries(params)).toEqual({ opportunityId: '7', title: 'Designer', company: 'Example', deadline: '2099-01-01', type: 'Internship' });
  });
  it('rejects malformed list responses', () => expect(() => unpackOpportunityPage({ bad: [] })).toThrow());
});
