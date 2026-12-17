import { useRef } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { services, projects, team, strengths, company, whatsappLink } from '../data/config.js';

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}>{children}</motion.div>
);
export const Head = ({ title, accent, text }) => (
  <Reveal className="head"><h2>{title} {accent && <em>{accent}</em>}</h2>{text && <p>{text}</p>}</Reveal>
);
const Icon = ({ name, size = 26 }) => { const C = Icons[name] || Icons.Cpu; return <C size={size} />; };

export function About() {
  const vm = [['Target', 'Our vision', 'To be a trusted technology partner for businesses in Zanzibar and East Africa.'],
    ['Flag', 'Our mission', 'To build reliable digital and security solutions that help businesses work better and grow with confidence.']];
  const values = ['Quality in every detail', 'Honesty with clients', 'Security first', 'Continuous learning', 'Practical innovation'];
  return (
    <section id="about" className="sec">
      <div className="container split">
        <Reveal>
          <h2>A new technology company with <em>serious</em> standards.</h2>
          <p className="muted">{company.name} is based in {company.location}. {company.status} We cover the full IT journey: we build your digital presence, secure your systems and help you innovate.</p>
          <ul className="values">{values.map((v) => <li key={v}><Icons.Check size={16} />{v}</li>)}</ul>
        </Reveal>
        <div className="stack">
          {vm.map(([ic, t, p], i) => <Reveal key={t} delay={i * 0.12} className="card glass-card"><Icon name={ic} /><h3>{t}</h3><p>{p}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, i }) {
  const ref = useRef(null);
  const move = (e) => { const r = ref.current.getBoundingClientRect(); ref.current.style.setProperty('--x', `${e.clientX - r.left}px`); ref.current.style.setProperty('--y', `${e.clientY - r.top}px`); };
  return (
    <Reveal delay={(i % 3) * 0.08}>
      <article ref={ref} className="svc" onMouseMove={move} tabIndex={0}>
        <span className="ic"><Icon name={s[0]} /></span><span className="num">/{String(i + 1).padStart(2, '0')}</span>
        <h3>{s[1]}</h3><p>{s[2]}</p>
        <a href={whatsappLink(`Hello iSmart IT Solutions, I would like to ask about: ${s[1]}.`)} target="_blank" rel="noopener noreferrer">Ask about this service <Icons.ArrowUpRight size={16} /></a>
      </article>
    </Reveal>
  );
}
export function Services() {
  return (
    <section id="services" className="sec alt">
      <div className="container">
        <Head title="What" accent="we do" text="Nine services, one accountable team, from your first website to your last camera." />
        <div className="grid3">{services.map((s, i) => <ServiceCard key={s[1]} s={s} i={i} />)}</div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="container">
        <Head title="Our featured" accent="projects" text="Real work, honestly described." />
        <div className="grid3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="proj">
                <div className="shot">
                  <div className="bar"><i /><i /><i /></div>
                  {p.image ? <img src={p.image} alt={`${p.title} website screenshot`} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} /> : null}
                  <div className="shot-fallback"><Icons.Globe size={34} /><span>{p.title}</span></div>
                  <div className="shot-hover"><Icons.Eye size={18} /> {p.type}</div>
                </div>
                <div className="proj-body">
                  <span className={`tag ${p.status === 'Completed' ? 'ok' : ''}`}>{p.status}</span>
                  <h3>{p.title}</h3><p>{p.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="sec alt">
      <div className="container">
        <Head title="Meet the" accent="team" text="The people behind iSmart IT Solutions." />
        <div className="grid3">
          {team.map(([n, r, d], i) => (
            <Reveal key={n} delay={i * 0.1}>
              <article className="member">
                <div className="avatar">{n.split(' ').map((x) => x[0]).slice(0, 2).join('')}</div>
                <h3>{n}</h3><b>{r}</b><p>{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="sec alt">
      <div className="container">
        <Head title="Why choose" accent="iSmart" text="Strengths you can check for yourself by talking to us." />
        <div className="grid3">
          {strengths.map(([ic, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08}><div className="why"><Icon name={ic} size={24} /><div><h3>{t}</h3><p>{d}</p></div></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [['Discovery', 'We listen to your goals, budget and challenges in a short call.'], ['Strategy', 'We propose a clear solution, timeline and cost before work starts.'], ['Build', 'We design and deliver in visible stages, with regular updates.'], ['Launch & support', 'We go live together and stay available to support you afterwards.']];
  return (
    <section id="process" className="sec">
      <div className="container">
        <Head title="How we" accent="work" text="A simple path from idea to a working solution." />
        <div className="steps">{steps.map(([t, d], i) => <Reveal key={t} delay={i * 0.1} className="step"><span>/0{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="sec cta">
      <Reveal className="container">
        <h2>Ready to build something <em>great</em>?</h2>
        <p>Tell us about your project and we will reply as soon as we can.</p>
        <div className="row center"><a className="btn" href="#quote">Start a project</a><a className="btn btn-soft" href={whatsappLink('Hello iSmart IT Solutions, I would like to start a project.')} target="_blank" rel="noopener noreferrer">WhatsApp us</a></div>
      </Reveal>
    </section>
  );
}
