import { ArrowLeft, Bookmark, ExternalLink, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { OpportunityMeta } from '../components/OpportunityCard';
import { ErrorState } from '../components/States';
import { getOpportunity } from '../services/opportunityService';
import { applicationHandoff } from '../services/applicationHandoff';

export default function DetailsPage({ notify }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);
  const { savedIds, toggleSaved, addRecent } = useApp();
  useEffect(() => {
    const controller = new AbortController();
    getOpportunity(id, { signal: controller.signal }).then((result) => { setItem(result); addRecent(result.id); }).catch((err) => {
      if (err.name !== 'AbortError' && err.code !== 'ERR_CANCELED') setError(err.message || 'Unable to load this listing.');
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id, retryKey, addRecent]);
  if (loading) return <main className="shell state-page"><p role="status">Loading opportunity…</p></main>;
  if (error || !item) return <main className="shell state-page"><ErrorState message={error} onRetry={() => { setLoading(true); setError(''); setRetryKey((key) => key + 1); }} /><Link className="text-link" to="/opportunities"><ArrowLeft size={16} />Back to opportunities</Link></main>;
  const saved = savedIds.includes(id);
  const handoff = applicationHandoff(item);
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); notify('Link copied to your clipboard.'); } catch { notify('Please copy the URL from your browser.'); }
  };
  return <main className="detail-page"><div className="shell breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/opportunities">Opportunities</Link><span>/</span><span aria-current="page">{item.title}</span></div>
    <section className="shell detail-layout"><div className="detail-main"><Link className="back-link" to="/opportunities"><ArrowLeft size={17} />All opportunities</Link><div className="detail-heading"><span className={`company-logo company-logo-large logo-${item.logoTone}`}>{item.company.split(' ').map((word) => word[0]).slice(0, 2).join('')}</span><div><p className="eyebrow">{item.company}</p><h1>{item.title}</h1><OpportunityMeta opportunity={item} /></div></div>
      <div className="detail-mobile-actions">{handoff ? (handoff.external ? <a className="button" href={handoff.href} target="_blank" rel="noopener noreferrer">{handoff.label} <ExternalLink size={17} /></a> : <Link className="button" to={handoff.href}>{handoff.label}</Link>) : <span className="expired-note">Application unavailable</span>}<button className="icon-button" onClick={() => toggleSaved(id)} aria-label={saved ? 'Remove from saved' : 'Save opportunity'}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button></div>
      <dl className="mobile-quick-facts quick-facts"><div><dt>Opportunity ID</dt><dd>{item.id}</dd></div><div><dt>Category</dt><dd>{item.category}</dd></div><div><dt>Availability</dt><dd>{item.status || 'Open'}</dd></div><div><dt>Compensation</dt><dd>{item.compensationLabel}</dd></div><div><dt>Deadline</dt><dd>{item.deadline && Number.isFinite(Date.parse(item.deadline)) ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(item.deadline)) : 'Not provided'}</dd></div></dl>
      {item.source && <section className="description-section"><p>Source: {item.source}. Location: {item.location}. Confirm availability and application instructions with the provider.</p></section>}
      <section className="description-section"><h2>About this opportunity</h2><p>{item.description}</p></section>
      {item.responsibilities.length > 0 && <section className="description-section"><h2>What you’ll do</h2><ul>{item.responsibilities.map((text) => <li key={text}>{text}</li>)}</ul></section>}
      {item.qualifications.length > 0 && <section className="description-section"><h2>Qualifications</h2><ul>{item.qualifications.map((text) => <li key={text}>{text}</li>)}</ul></section>}
      {item.skills.length > 0 && <section className="description-section"><h2>Skills</h2><div className="tag-list">{item.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></section>}
      {item.benefits.length > 0 && <section className="description-section"><h2>Benefits</h2><ul>{item.benefits.map((text) => <li key={text}>{text}</li>)}</ul></section>}</div>
      <aside className="application-panel"><h2>{handoff ? 'Interested in this role?' : 'Application unavailable'}</h2><p>{handoff ? 'Review eligibility and continue through the configured application path.' : 'This opportunity is closed or has no valid application link.'}</p>{handoff && (handoff.external ? <a className="button full-width" href={handoff.href} target="_blank" rel="noopener noreferrer">{handoff.label} <ExternalLink size={17} /></a> : <Link className="button full-width" to={handoff.href}>{handoff.label}</Link>)}<button className="save-full" onClick={() => toggleSaved(id)}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved opportunity' : 'Save opportunity'}</button><button className="share-full" onClick={share}><Share2 size={18} />Share opportunity</button><hr /><dl className="quick-facts"><div><dt>Opportunity ID</dt><dd>{item.id}</dd></div><div><dt>Category</dt><dd>{item.category}</dd></div><div><dt>Availability</dt><dd>{item.status || 'Open'}</dd></div><div><dt>Compensation</dt><dd>{item.compensationLabel}</dd></div><div><dt>Deadline</dt><dd>{item.deadline && Number.isFinite(Date.parse(item.deadline)) ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(item.deadline)) : 'Not provided'}</dd></div><div><dt>Source</dt><dd>{item.source || 'Team API'}</dd></div></dl></aside>
    </section></main>;
}
