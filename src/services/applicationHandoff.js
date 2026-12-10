export function applicationHandoff(opportunity) {
  if (!opportunity || opportunity.isExpired || opportunity.isClosed || /^(closed|inactive|expired|filled|cancelled|canceled|archived)$/i.test(opportunity.status || '')) return null;
  if (opportunity.applicationUrl) {
    try {
      const url = new URL(opportunity.applicationUrl);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null;
      return { href: url.href, external: true, label: 'Apply on source' };
    } catch { return null; }
  }
  const route = import.meta.env.VITE_APPLICATION_ROUTE || '/apply';
  if (!/^\/(?!\/)/.test(route)) return null;
  const query = new URLSearchParams({
    opportunityId: opportunity.id,
    title: opportunity.title,
    company: opportunity.company,
    deadline: opportunity.deadline || '',
    type: opportunity.type,
  });
  return { href: `${route}?${query}`, external: /^https?:\/\//i.test(route), label: 'Apply now' };
}
