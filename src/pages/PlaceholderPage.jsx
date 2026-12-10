import { ArrowLeft, Construction } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function PlaceholderPage({ type = 'integration' }) {
  const location = useLocation();
  const isAuth = ['login', 'register'].includes(type);
  return <main className="shell placeholder-page"><div className="state-card"><Construction size={36} /><p className="section-kicker">Team integration point</p><h1>{isAuth ? `${type === 'login' ? 'Log in' : 'Create an account'} route reserved` : 'Application route reserved'}</h1><p>{isAuth ? 'This discovery module links here so your authentication team can add its screen and session handling without changing navigation.' : 'AABJORA does not claim an application has been submitted. Connect this route to your team’s application workflow to complete this action.'}</p><code>{location.pathname}{location.search}</code><Link className="button button-secondary" to="/opportunities"><ArrowLeft size={16} />Return to opportunities</Link></div></main>;
}
