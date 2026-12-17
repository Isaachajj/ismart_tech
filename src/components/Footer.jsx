import { company, nav, services } from '../data/config.js';
import Logo from './Logo.jsx';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot">
        <div><Logo className="foot-logo" /><p>{company.slogan.join(' • ')}</p></div>
        <div><h4>Location</h4><p>{company.location}</p><p>{company.email}</p><p>{company.whatsappDisplay}</p></div>
        <div><h4>Links</h4>{nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
        <div><h4>Services</h4>{services.slice(0, 6).map((s) => <a key={s[1]} href="#services">{s[1]}</a>)}</div>
      </div>
      <p className="legal container">© {new Date().getFullYear()} {company.name}. {company.status}</p>
    </footer>
  );
}
