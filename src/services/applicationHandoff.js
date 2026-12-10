export function applicationHandoff(opportunity) {
  if (!opportunity || opportunity.isExpired) return null;
  if (opportunity.applicationUrl) {
    return { href: opportunity.applicationUrl, external: /^https?:\/\//i.test(opportunity.applicationUrl), label: 'Apply on source' };
  }
  const route = import.meta.env.VITE_APPLICATION_ROUTE || '/apply';
  const query = new URLSearchParams({
    opportunityId: opportunity.id,
    title: opportunity.title,
    company: opportunity.company,
    deadline: opportunity.deadline || '',
    type: opportunity.type,
  });
  return { href: `${route}?${query}`, external: /^https?:\/\//i.test(route), label: 'Apply now' };
}
