import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { Head, Reveal } from './Sections.jsx';
import { company, services, whatsappLink, gmailLink, mailtoLink, generalInquiry } from '../data/config.js';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const Field = ({ label, error, children }) => (<label className="field"><span>{label}</span>{children}{error && <em role="alert">{error}</em>}</label>);

export function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = 'Enter your name.';
    if (!emailOk(f.email)) x.email = 'Enter a valid email address.';
    if (f.message.trim().length < 10) x.message = 'Write at least 10 characters.';
    setErr(x);
    if (Object.keys(x).length) return;
    window.location.href = mailtoLink(`Website inquiry from ${f.name}`, `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`);
    setSent(true);
  };
  return (
    <section id="contact" className="sec">
      <div className="container">
        <Head title="Contact us" text="Talk to us directly or send a message." />
        <div className="split">
          <Reveal className="stack">
            <a className="contact-card" href={whatsappLink(generalInquiry)} target="_blank" rel="noopener noreferrer"><MessageCircle /><div><b>WhatsApp</b><span>{company.whatsappDisplay}</span></div></a>
            <a className="contact-card" href={gmailLink('Inquiry from website', 'Hello iSmart IT Solutions,\n\n')} target="_blank" rel="noopener noreferrer"><Mail /><div><b>Gmail</b><span>{company.email}</span></div></a>
            <a className="contact-card" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noopener noreferrer"><MapPin /><div><b>Location</b><span>{company.location}</span></div></a>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="form" onSubmit={submit} noValidate>
              <Field label="Your name" error={err.name}><input value={f.name} onChange={set('name')} autoComplete="name" /></Field>
              <Field label="Your email" error={err.email}><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
              <Field label="Message" error={err.message}><textarea rows="5" value={f.message} onChange={set('message')} /></Field>
              <button className="btn" type="submit"><Send size={18} /> Open in my email app</button>
              {sent && <p className="ok-note">Your email app should open with the message ready. Press send there to deliver it.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Quote() {
  const [f, setF] = useState({ name: '', email: '', service: services[0][1], details: '' });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const msg = `Hello iSmart IT Solutions, I would like a quote.\n\nName: ${f.name}\nEmail: ${f.email}\nService: ${f.service}\nProject description: ${f.details}`;
  const act = (kind) => {
    const x = {};
    if (f.name.trim().length < 2) x.name = 'Enter your name.';
    if (!emailOk(f.email)) x.email = 'Enter a valid email address.';
    if (f.details.trim().length < 15) x.details = 'Describe your project in at least 15 characters.';
    setErr(x);
    if (Object.keys(x).length) return;
    const url = kind === 'wa' ? whatsappLink(msg) : gmailLink(`Quote request: ${f.service}`, msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  return (
    <section id="quote" className="sec alt">
      <div className="container narrow">
        <Head title="Request a quote" text="Fill in the details and we will receive them as a structured message on WhatsApp or Gmail. Nothing is stored on this website." />
        <Reveal>
          <form className="form" onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="two">
              <Field label="Name" error={err.name}><input value={f.name} onChange={set('name')} autoComplete="name" /></Field>
              <Field label="Email" error={err.email}><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
            </div>
            <Field label="Service"><select value={f.service} onChange={set('service')}>{services.map((s) => <option key={s[1]}>{s[1]}</option>)}</select></Field>
            <Field label="Project description" error={err.details}><textarea rows="5" value={f.details} onChange={set('details')} /></Field>
            <div className="row">
              <button type="button" className="btn" onClick={() => act('wa')}><MessageCircle size={18} /> Send via WhatsApp</button>
              <button type="button" className="btn btn-ghost" onClick={() => act('gm')}><Mail size={18} /> Send via Gmail</button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
