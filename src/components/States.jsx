import { AlertCircle, RefreshCw, SearchX } from 'lucide-react';

export function OpportunitySkeleton({ count = 6 }) { return <div className="opportunity-grid">{Array.from({ length: count }, (_, index) => <div className="skeleton-card" key={index}><span /><span /><span /><span /></div>)}</div>; }

export function EmptyState({ onReset }) { return <div className="state-card"><SearchX size={34} /><h2>No opportunities match those filters</h2><p>Try removing a filter or searching with a broader skill, role, or location.</p><button className="button button-secondary" onClick={onReset}>Reset filters</button></div>; }

export function ErrorState({ message = 'We could not load opportunities.', onRetry }) { return <div className="state-card error-state"><AlertCircle size={34} /><h2>Something needs a second try</h2><p>{message}</p><button className="button button-secondary" onClick={onRetry}><RefreshCw size={16} />Try again</button></div>; }
