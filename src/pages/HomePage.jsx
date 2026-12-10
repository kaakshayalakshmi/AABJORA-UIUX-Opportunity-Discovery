import { ArrowRight, BriefcaseBusiness, CheckCircle2, Compass, GraduationCap, MapPinned, Search, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { categories } from '../data/opportunities';
import { useEffect, useState } from 'react';
import { getOpportunities } from '../services/opportunityService';
import OpportunityCard from '../components/OpportunityCard';
import SearchBar from '../components/SearchBar';
import { useApp } from '../context/AppContext';

const categoryIcons = { Engineering: '⌘', 'Data & Analytics': '◫', Design: '✦', Marketing: '◌', Product: '◈', 'Customer Success': '◎' };

export default function HomePage() {
  const navigate = useNavigate();
  const { recentIds } = useApp();
  const [opportunities, setOpportunities] = useState([]);
  const [sourceError, setSourceError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    getOpportunities({ signal: controller.signal }).then(setOpportunities).catch((error) => {
      if (error.name !== 'AbortError' && error.code !== 'ERR_CANCELED') setSourceError(true);
    });
    return () => controller.abort();
  }, []);
  const featured = opportunities.slice(0, 3);
  const internships = opportunities.filter((item) => item.type === 'Internship').slice(0, 3);
  const recent = recentIds.map((id) => opportunities.find((item) => item.id === id)).filter(Boolean).slice(0, 3);
  const search = ({ query, location }) => navigate(`/opportunities?${new URLSearchParams({ ...(query && { query }), ...(location && { location }) })}`);
  return <>
    <section className="hero"><div className="hero-orb orb-one" /><div className="hero-orb orb-two" /><div className="shell hero-inner"><div className="hero-copy"><p className="section-kicker light-kicker"><Sparkles size={16} />Built for first meaningful steps</p><h1>Your ambition.<br /><em>Your opportunity.</em><br />Your future.</h1><p className="hero-lede">A calmer way to discover roles where your skills can make a real start.</p><SearchBar onSearch={search} /><p className="hero-hint"><CheckCircle2 size={15} />Search roles, skills, companies, and locations</p></div><div className="hero-art" aria-hidden="true"><div className="orbit-line" /><div className="signal-card signal-card-top"><span className="signal-icon"><Compass size={20} /></span><div><strong>Find your direction</strong><small>Explore with clarity</small></div></div><div className="signal-card signal-card-bottom"><span className="signal-icon"><GraduationCap size={20} /></span><div><strong>Grow with purpose</strong><small>Start where you are</small></div></div><div className="hero-shape"><span>ab</span></div></div></div></section>
    <section className="trust-strip"><div className="shell"><span>Designed for students, freshers, and early-career professionals</span><div><span>Discover</span><i /><span>Prepare</span><i /><span>Apply</span></div></div></section>
    <section className="section shell"><div className="section-heading"><div><p className="section-kicker">Latest opportunities</p><h2>Roles with room to grow</h2><p>Listings from Jobicy. Availability and eligibility should be checked at the source.</p></div><Link className="text-link with-icon" to="/opportunities">Explore all <ArrowRight size={17} /></Link></div>{sourceError && <p role="status">Live listings are currently unavailable. Please try again later.</p>}<div className="opportunity-grid featured-grid">{featured.map((opportunity) => <OpportunityCard key={opportunity.id} opportunity={opportunity} variant="featured" />)}</div></section>
    <section className="category-section"><div className="shell"><div className="section-heading"><div><p className="section-kicker">Explore by path</p><h2>Find work that matches your curiosity</h2></div></div><div className="category-grid">{categories.slice(0, 6).map((category) => <Link key={category} to={`/opportunities?query=${encodeURIComponent(category)}`} className="category-card"><span>{categoryIcons[category] || '◌'}</span><strong>{category}</strong><small>Browse opportunities <ArrowRight size={14} /></small></Link>)}</div></div></section>
    <section className="section shell split-section"><div className="editorial-card"><p className="section-kicker">Internships</p><h2>Learn in the real world, with a little less guessing.</h2><p>Find structured openings that help you build practical confidence alongside your studies.</p><Link className="button button-secondary" to="/internships">Browse internships <ArrowRight size={17} /></Link></div><div className="mini-list">{internships.map((item) => <Link key={item.id} to={`/opportunities/${item.id}`} className="mini-opportunity"><span className={`company-logo logo-${item.logoTone}`}>{item.company.split(' ').map((word) => word[0]).slice(0, 2).join('')}</span><div><strong>{item.title}</strong><small>{item.company} · {item.workMode}</small></div><ArrowRight size={18} /></Link>)}</div></section>
    <section className="how-section"><div className="shell"><div className="section-heading centered"><p className="section-kicker">How it works</p><h2>A more considered job search</h2><p>Three small steps. One better next move.</p></div><div className="steps"><div><span>01</span><Search size={26} /><h3>Explore with intent</h3><p>Search by role, skill, company, or location—and refine at your own pace.</p></div><div><span>02</span><MapPinned size={26} /><h3>Understand the fit</h3><p>See clear expectations, work modes, skills, and details before you apply.</p></div><div><span>03</span><BriefcaseBusiness size={26} /><h3>Take your next step</h3><p>Save possibilities, revisit them later, and apply when you feel ready.</p></div></div></div></section>
    {recent.length > 0 && <section className="section shell"><div className="section-heading"><div><p className="section-kicker">Pick up where you left off</p><h2>Recently viewed</h2></div></div><div className="opportunity-grid">{recent.map((opportunity) => <OpportunityCard key={opportunity.id} opportunity={opportunity} />)}</div></section>}
    <section className="cta-section shell"><div><p className="section-kicker light-kicker">Ready when you are</p><h2>There’s a place for your next good idea.</h2><p>Start exploring early-career roles without the noise.</p></div><Link className="button button-light" to="/opportunities">Discover opportunities <ArrowRight size={18} /></Link></section>
  </>;
}
