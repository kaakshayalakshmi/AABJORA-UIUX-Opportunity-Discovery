import { Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Filters from '../components/Filters';
import OpportunityCard from '../components/OpportunityCard';
import { EmptyState, ErrorState, OpportunitySkeleton } from '../components/States';
import { getOpportunities } from '../services/opportunityService';
import { defaultFilters, filterOpportunities, filtersFromSearch, searchFromFilters } from '../utils/opportunityFilters';

function useDebouncedValue(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => { const timer = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(timer); }, [value, delay]);
  return debounced;
}

const copy = {
  all: { kicker: 'Opportunity discovery', title: 'Make your next move feel more like you.', description: 'Explore the latest available remote listings from Jobicy. Confirm eligibility and availability at the original source.' },
  jobs: { kicker: 'Jobs', title: 'Start a career that keeps moving forward.', description: 'Explore early-career roles with clear information before you apply.' },
  internships: { kicker: 'Internships', title: 'Put what you’re learning into practice.', description: 'Find practical, structured ways to build your confidence and portfolio.' },
};

export default function ListingsPage({ listingType = 'all' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => filtersFromSearch(searchParams));
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  const debouncedQuery = useDebouncedValue(filters.query);
  const text = copy[listingType];

  useEffect(() => {
    const controller = new AbortController();
    getOpportunities({ signal: controller.signal }).then(setItems).catch((requestError) => {
      if (requestError.name !== 'AbortError' && requestError.code !== 'ERR_CANCELED') setError(requestError.message || 'The opportunity service did not respond.');
    }).finally(() => { if (!controller.signal.aborted) setIsLoading(false); });
    return () => controller.abort();
  }, [retryKey]);

  useEffect(() => { setSearchParams(searchFromFilters(filters), { replace: true }); }, [filters, setSearchParams]);

  const effectiveFilters = useMemo(() => ({ ...filters, query: debouncedQuery }), [filters, debouncedQuery]);
  const results = useMemo(() => filterOpportunities(items, effectiveFilters, listingType), [items, effectiveFilters, listingType]);
  const setFilter = (key, value) => { setVisibleCount(12); setFilters((current) => ({ ...current, [key]: value })); };
  const reset = () => { setVisibleCount(12); setFilters(defaultFilters); };
  const activeCount = Object.entries(filters).filter(([key, value]) => key !== 'query' && key !== 'sort' && value !== defaultFilters[key]).length;

  const retry = () => { setIsLoading(true); setError(''); setRetryKey((key) => key + 1); };
  return <main>
    <section className="listing-hero"><div className="shell"><p className="section-kicker">{text.kicker}</p><h1>{text.title}</h1><p>{text.description}</p><label className="listing-search"><Search size={19} /><span className="sr-only">Search opportunities</span><input value={filters.query} onChange={(event) => setFilter('query', event.target.value)} placeholder="Search by role, skill, or company" /></label></div></section>
    <section className="shell listing-layout">
      <Filters filters={filters} setFilter={setFilter} reset={reset} activeCount={activeCount} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} items={items} />
      {mobileOpen && <button className="filter-backdrop" type="button" aria-label="Close filters" onClick={() => setMobileOpen(false)} />}
      <div className="listing-content">
        <div className="results-toolbar"><div><p aria-live="polite">{isLoading ? 'Finding opportunities…' : `${results.length} ${results.length === 1 ? 'opportunity' : 'opportunities'} found`}</p><small>Live-source availability can change; verify before applying.</small>{filters.query !== debouncedQuery && <small>Updating results…</small>}</div><div className="toolbar-actions"><button className="filter-trigger" type="button" onClick={() => setMobileOpen(true)}><SlidersHorizontal size={17} />Filters{activeCount > 0 && <span>{activeCount}</span>}</button><label className="sort-control"><span className="sr-only">Sort opportunities</span><select value={filters.sort} onChange={(event) => setFilter('sort', event.target.value)}><option value="newest">Newest first</option><option value="relevance">Relevance</option><option value="deadline">Deadline</option>{filters.currency && filters.period && <option value="compensation">Highest compensation</option>}</select></label></div></div>
        {isLoading ? <OpportunitySkeleton /> : error ? <ErrorState message={error} onRetry={retry} /> : results.length ? <div className="opportunity-grid">{results.slice(0, visibleCount).map((opportunity) => <OpportunityCard key={opportunity.id} opportunity={opportunity} />)}</div> : <EmptyState onReset={reset} />}
        {!isLoading && !error && visibleCount < results.length && <div className="pagination"><button className="button button-secondary" onClick={() => setVisibleCount((count) => count + 12)}>Load more</button></div>}
      </div>
    </section>
  </main>;
}
