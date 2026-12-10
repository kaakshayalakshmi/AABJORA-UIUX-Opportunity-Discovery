export const defaultFilters = {
  query: '',
  location: '',
  category: '',
  workMode: '',
  type: '',
  experience: '',
  minimumCompensation: '',
  maximumCompensation: '',
  paidOnly: false,
  currency: '',
  period: '',
  status: '',
  sort: 'newest',
};

export function filterOpportunities(items, filters, listingType = 'all') {
  const bounds = [filters.minimumCompensation, filters.maximumCompensation];
  if (bounds.some((value) => value !== '' && (!Number.isFinite(Number(value)) || Number(value) < 0)) || (bounds.every((value) => value !== '') && Number(bounds[0]) > Number(bounds[1]))) return [];
  const normalizedQuery = filters.query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const searchable = [item.title, item.company, item.location, item.category, ...item.skills].join(' ').toLowerCase();
    if (listingType === 'jobs' && /intern/i.test(item.type)) return false;
    if (listingType === 'internships' && !/intern/i.test(item.type)) return false;
    if (normalizedQuery && !searchable.includes(normalizedQuery)) return false;
    if (filters.location && ![item.location, item.workMode].some((value) => value.toLowerCase().includes(filters.location.trim().toLowerCase()))) return false;
    if (filters.category && !item.category.toLowerCase().split(', ').includes(filters.category.toLowerCase())) return false;
    if (filters.workMode && item.workMode !== filters.workMode) return false;
    if (filters.type && !item.type.toLowerCase().includes(filters.type.toLowerCase())) return false;
    if (filters.experience && item.experience !== filters.experience) return false;
    if (filters.status === 'open' && (item.isExpired || item.isClosed)) return false;
    if (filters.status === 'expired' && !item.isExpired) return false;
    if (filters.paidOnly && !(item.compensationMin > 0 || item.compensationMax > 0 || item.compensation > 0)) return false;
    if (filters.currency && item.compensationCurrency !== filters.currency) return false;
    if (filters.period && item.compensationPeriod !== filters.period) return false;
    if (filters.minimumCompensation && (!filters.currency || !filters.period || item.compensationCurrency !== filters.currency || item.compensationPeriod !== filters.period || (item.compensationMax ?? item.compensationMin ?? -1) < Number(filters.minimumCompensation))) return false;
    if (filters.maximumCompensation && (!filters.currency || !filters.period || item.compensationCurrency !== filters.currency || item.compensationPeriod !== filters.period || (item.compensationMin ?? item.compensationMax ?? Infinity) > Number(filters.maximumCompensation))) return false;
    return true;
  });

  return filtered.sort((a, b) => {
    if (filters.sort === 'compensation' && filters.currency && filters.period) return (b.compensationMax ?? b.compensationMin ?? -1) - (a.compensationMax ?? a.compensationMin ?? -1);
    if (filters.sort === 'deadline') {
      const aDeadline = Date.parse(a.deadline || '') || Number.POSITIVE_INFINITY;
      const bDeadline = Date.parse(b.deadline || '') || Number.POSITIVE_INFINITY;
      return aDeadline - bDeadline;
    }
    if (filters.sort === 'relevance' && normalizedQuery) {
      const aScore = [a.title, a.company, ...a.skills].join(' ').toLowerCase().includes(normalizedQuery) ? 1 : 0;
      const bScore = [b.title, b.company, ...b.skills].join(' ').toLowerCase().includes(normalizedQuery) ? 1 : 0;
      return bScore - aScore || a.postedDaysAgo - b.postedDaysAgo;
    }
    return (a.postedDaysAgo ?? Number.POSITIVE_INFINITY) - (b.postedDaysAgo ?? Number.POSITIVE_INFINITY);
  });
}

export function filtersFromSearch(searchParams) {
  return Object.fromEntries(Object.keys(defaultFilters).map((key) => [
    key,
    key === 'paidOnly' ? searchParams.get(key) === 'true' : searchParams.get(key) ?? defaultFilters[key],
  ]));
}

export function searchFromFilters(filters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value && value !== defaultFilters[key]) params.set(key, String(value));
  });
  return params;
}
