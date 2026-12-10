import apiClient from './apiClient';
import { categories } from '../data/opportunities';
import { mapJobicy } from './jobicy';
import { normalizeSpringOpportunity, unpackOpportunityPage } from './opportunityNormalizer';
import { opportunitySource } from './apiClient';

export async function getOpportunities({ signal } = {}) {
  if (opportunitySource === 'spring') {
    const { data } = await apiClient.get('/api/opportunities', { signal });
    return unpackOpportunityPage(data).map(normalizeSpringOpportunity).filter(Boolean);
  }
  const { data } = await apiClient.get('/api/jobicy', { signal, baseURL: '' });
  if (!Array.isArray(data?.jobs)) throw new Error('The live opportunity source returned an invalid response.');
  return data.jobs.map((job) => mapJobicy(job, data.fetchedAt)).filter(Boolean);
}

export async function getOpportunity(id, { signal } = {}) {
  if (opportunitySource === 'spring') {
    const { data } = await apiClient.get(`/api/opportunities/${encodeURIComponent(id)}`, { signal });
    const item = normalizeSpringOpportunity(data);
    if (!item) throw new Error('The opportunity service returned an invalid record.');
    return item;
  }
  if (!/^jobicy-\d+$/.test(id)) throw new Error('This opportunity could not be found. Please browse the current listings.');
  const items = await getOpportunities({ signal });
  const item = items.find((job) => job.id === id);
  if (!item) throw new Error('This listing is no longer in the current feed. Please search again or visit the original source.');
  return item;
}

export async function getCategories() {
  return categories;
}
