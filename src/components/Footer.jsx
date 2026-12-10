import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-intro"><Logo /><p>Clearer starts for curious people. Discover the next role that helps you grow.</p><span className="demo-note">Listings are provided by Jobicy; check the source for current availability.</span></div>
      <div><h2>Explore</h2><Link to="/jobs">Jobs</Link><Link to="/internships">Internships</Link><Link to="/opportunities">All opportunities</Link></div>
      <div><h2>Career paths</h2><Link to="/opportunities?query=Engineering">Engineering</Link><Link to="/opportunities?query=Design">Design</Link><Link to="/opportunities?query=Data">Data &amp; analytics</Link></div>
      <div><h2>For your team</h2><Link to="/register">Create an account</Link><Link to="/login">Log in</Link></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} AABJORA</span><span>Made for meaningful beginnings <Heart size={14} aria-hidden="true" /></span></div>
  </footer>;
}
