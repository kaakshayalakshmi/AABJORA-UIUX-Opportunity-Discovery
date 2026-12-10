import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link className="brand" to="/" aria-label="AABJORA home">
      <img className="brand-mark" src="/logo.svg" alt="" width="29" height="29" />
      <span>AABJORA</span>
    </Link>
  );
}
