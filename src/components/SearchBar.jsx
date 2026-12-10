import { MapPin, Search } from 'lucide-react';
import { useState } from 'react';

export default function SearchBar({ initialQuery = '', initialLocation = '', onSearch, compact = false }) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const submit = (event) => { event.preventDefault(); onSearch({ query, location }); };
  return <form className={`search-bar ${compact ? 'compact-search' : ''}`} onSubmit={submit}>
    <label><Search size={20} aria-hidden="true" /><span className="sr-only">Search by role, skill, or company</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Job title, skill, or company" /></label>
    <label><MapPin size={20} aria-hidden="true" /><span className="sr-only">Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City or remote" /></label>
    <button className="button" type="submit"><Search size={18} />Search</button>
  </form>;
}
