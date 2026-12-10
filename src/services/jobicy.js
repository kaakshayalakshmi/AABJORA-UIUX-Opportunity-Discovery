import { isExpired } from './opportunityNormalizer';

function plainText(html) {
  const node = document.createElement('textarea');
  node.innerHTML = String(html || '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]*>/g, ' ');
  return node.value.replace(/\s+/g, ' ').trim();
}

export function mapJobicy(job, fetchedAt) {
  if (!job.id || !job.jobTitle || !job.companyName || !/^https:\/\/jobicy\.com\/jobs\//i.test(job.url || '')) return null;
  const published = Date.parse(job.pubDate);
  const minimum = Number(job.salaryMin) || null;
  const maximum = Number(job.salaryMax) || null;
  const compensationLabel = minimum || maximum
    ? `${job.salaryCurrency || 'Currency not specified'} ${[minimum, maximum].filter(Boolean).map((n) => n.toLocaleString()).join(' – ')}${job.salaryPeriod ? ` / ${job.salaryPeriod}` : ''}`
    : 'Compensation not disclosed';
  const deadline = job.expiryDate || null;
  const expired = isExpired(deadline);
  return {
    id: `jobicy-${job.id}`, title: plainText(job.jobTitle), company: plainText(job.companyName),
    location: plainText(job.jobGeo) || 'Eligibility not specified', workMode: 'Remote',
    type: (job.jobType || []).join(', ') || 'Not specified', category: (job.jobIndustry || []).join(', ') || 'Not specified',
    // Different currencies and periods are not comparable; numeric filters cannot use these amounts safely.
    compensation: null, compensationMin: minimum, compensationMax: maximum, compensationCurrency: job.salaryCurrency || null, compensationPeriod: job.salaryPeriod || null, compensationLabel, experience: plainText(job.jobLevel) || 'Not specified', skills: [],
    postedDaysAgo: Number.isFinite(published) ? Math.max(1, Math.floor((Date.now() - published) / 86400000) + 1) : null,
    deadline, status: expired ? 'Expired' : 'Open', isExpired: expired, isClosed: expired, description: plainText(job.jobDescription || job.jobExcerpt) || 'See the original listing for details.',
    responsibilities: [], qualifications: [], benefits: [], logoTone: 'indigo', source: 'Jobicy', sourceUrl: job.url, applicationUrl: job.url, fetchedAt,
  };
}
