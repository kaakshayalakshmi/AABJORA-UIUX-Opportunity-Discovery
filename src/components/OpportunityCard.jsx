import { Bookmark, BriefcaseBusiness, CalendarDays, ChevronRight, Clock3, ExternalLink, MapPin, MonitorSmartphone, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { applicationHandoff } from '../services/applicationHandoff';

const LogoFallback = ({ opportunity }) => <span className={`company-logo logo-${opportunity.logoTone}`}>{opportunity.company.split(' ').map((word) => word[0]).slice(0, 2).join('')}</span>;

export function OpportunityMeta({ opportunity, compact = false }) {
  return <div className={`opportunity-meta ${compact ? 'compact' : ''}`}>
    <span><MapPin size={15} />{opportunity.location}</span>
    <span><MonitorSmartphone size={15} />{opportunity.workMode}</span>
    <span><BriefcaseBusiness size={15} />{opportunity.type}</span>
    {opportunity.duration && <span><CalendarDays size={15} />{opportunity.duration}</span>}
    {!compact && <span><Wallet size={15} />{opportunity.compensationLabel}</span>}
  </div>;
}

export default function OpportunityCard({ opportunity, variant = 'standard' }) {
  const { savedIds, toggleSaved } = useApp();
  const isSaved = savedIds.includes(opportunity.id);
  const save = (event) => { event.preventDefault(); toggleSaved(opportunity.id); };
  const handoff = applicationHandoff(opportunity);
  const deadline = opportunity.deadline && Number.isFinite(Date.parse(opportunity.deadline))
    ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(opportunity.deadline))
    : 'Deadline not provided';
  return <article className={`opportunity-card ${variant === 'featured' ? 'featured-card' : ''}`}>
    <div className="card-topline"><LogoFallback opportunity={opportunity} /><button className={`save-button ${isSaved ? 'saved' : ''}`} type="button" onClick={save} aria-label={isSaved ? `Remove ${opportunity.title} from saved opportunities` : `Save ${opportunity.title}`}><Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} /></button></div>
    <div className="card-title-row"><div><p className="eyebrow">{opportunity.company}</p><h3><Link to={`/opportunities/${opportunity.id}`}>{opportunity.title}</Link></h3></div></div>
    <OpportunityMeta opportunity={opportunity} />
    <div className="tag-list">{opportunity.skills.slice(0, 3).map((skill) => <span key={skill} className="tag">{skill}</span>)}</div>
    <div className="card-facts"><span>#{opportunity.id}</span><span className={opportunity.isExpired || opportunity.isClosed ? 'status-expired' : 'status-open'}>{opportunity.status || 'Open'}</span><span>Deadline: {deadline}</span></div>
    <div className="card-footer"><span className="posted"><Clock3 size={14} />{opportunity.postedDaysAgo === null ? 'Posting date unavailable' : opportunity.postedDaysAgo === 1 ? 'Posted today' : `Posted ${opportunity.postedDaysAgo} days ago`}</span><div className="card-actions"><Link className="card-link" to={`/opportunities/${opportunity.id}`}>View details <ChevronRight size={16} /></Link>{handoff && (handoff.external ? <a className="card-link" href={handoff.href} target="_blank" rel="noopener noreferrer">{handoff.label} <ExternalLink size={15} /></a> : <Link className="card-link" to={handoff.href}>{handoff.label} <ChevronRight size={16} /></Link>)}</div></div>
  </article>;
}
