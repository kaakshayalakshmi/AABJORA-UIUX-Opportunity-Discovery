import { ArrowLeft, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() { return <main className="shell placeholder-page"><div className="state-card"><SearchX size={38} /><p className="section-kicker">Page not found</p><h1>That path doesn’t lead to an opportunity.</h1><p>The link may be out of date, or the page may have moved.</p><Link className="button button-secondary" to="/"><ArrowLeft size={16} />Return home</Link></div></main>; }
