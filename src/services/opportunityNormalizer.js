function text(value, fallback = 'Not specified') {
  if (typeof value === 'string' && value.trim()) return value.trim();
  if (typeof value === 'number') return String(value);
  return fallback;
}

function list(value) {
  if (Array.isArray(value)) return value.map((item) => text(item, '')).filter(Boolean);
  if (typeof value === 'string' && value.trim()) return value.split(/\n|,\s*/).map((item) => item.trim()).filter(Boolean);
  return [];
}

function number(value) {
  if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function companyName(value) {
  if (value && typeof value === 'object') return text(value.name || value.companyName);
  return text(value);
}

function formatCompensation(minimum, maximum, currency, period, supplied) {
  if (typeof supplied === 'string' && supplied.trim()) return supplied.trim();
  if (minimum === null && maximum === null) return 'Compensation not disclosed';
  const range = [minimum, maximum].filter((value) => value !== null).map((value) => value.toLocaleString()).join(' – ');
  return `${currency || 'Currency not specified'} ${range}${period ? ` / ${period}` : ''}`;
}

export function isExpired(deadline) {
  const value = typeof deadline === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(deadline) ? `${deadline}T23:59:59.999` : deadline;
  const timestamp = Date.parse(value || '');
  return Number.isFinite(timestamp) && timestamp < Date.now();
}

export function normalizeSpringOpportunity(raw) {
  const id = raw?.id ?? raw?.opportunityId;
  const title = raw?.title ?? raw?.opportunityTitle;
  if (id === undefined || id === null || !title) return null;

  const compensationMin = number(raw.compensationMin ?? raw.stipendMin ?? raw.salaryMin ?? raw.compensation);
  const compensationMax = number(raw.compensationMax ?? raw.stipendMax ?? raw.salaryMax ?? raw.compensation);
  const deadline = raw.deadline ?? raw.applicationDeadline ?? null;
  const suppliedStatus = text(raw.status ?? raw.availability, '');
  const expired = suppliedStatus.toLowerCase() === 'expired' || isExpired(deadline);
  const isClosed = expired || /^(closed|inactive|filled|cancelled|canceled|archived)$/i.test(suppliedStatus) || raw.active === false || raw.isActive === false;

  return {
    id: String(id),
    title: text(title),
    company: companyName(raw.company ?? raw.companyName),
    location: text(raw.location),
    workMode: text(raw.workMode ?? raw.mode),
    type: text(raw.type ?? raw.opportunityType ?? raw.employmentType),
    category: text(raw.category?.name ?? raw.category),
    duration: text(raw.duration, ''),
    experience: text(raw.experience ?? raw.eligibility, ''),
    compensation: compensationMin ?? compensationMax,
    compensationMin,
    compensationMax,
    compensationCurrency: text(raw.compensationCurrency ?? raw.currency, ''),
    compensationPeriod: text(raw.compensationPeriod ?? raw.payPeriod, ''),
    compensationLabel: formatCompensation(compensationMin, compensationMax, raw.compensationCurrency ?? raw.currency, raw.compensationPeriod ?? raw.payPeriod, raw.compensationLabel ?? raw.stipendLabel ?? raw.salaryLabel),
    skills: list(raw.skills ?? raw.requiredSkills),
    postedDaysAgo: number(raw.postedDaysAgo),
    deadline,
    status: expired ? 'Expired' : (suppliedStatus || (isClosed ? 'Inactive' : 'Open')),
    isExpired: expired,
    isClosed,
    description: text(raw.description),
    responsibilities: list(raw.responsibilities),
    qualifications: list(raw.qualifications ?? raw.eligibilityRequirements),
    benefits: list(raw.benefits),
    logoTone: text(raw.logoTone, 'indigo'),
    source: text(raw.source, 'Team API'),
    sourceUrl: raw.sourceUrl ?? raw.originalUrl ?? null,
    applicationUrl: raw.applicationUrl ?? raw.applyUrl ?? null,
  };
}

export function unpackOpportunityPage(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.opportunities)) return payload.opportunities;
  if (Array.isArray(payload?.items)) return payload.items;
  throw new Error('The opportunity service returned an invalid list response.');
}
