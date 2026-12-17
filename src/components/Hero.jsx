import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { company, services, whatsappLink, generalInquiry } from '../data/config.js';
import Logo from './Logo.jsx';

const dots = Array.from({ length: 18 }, (_, i) => ({ l: (i * 37 + 11) % 100, t: (i * 53 + 7) % 90, d: 4 + (i % 5) * 2, s: 2 + (i % 3) }));
const slogan = ['Build.', 'Secure.'];

export default function Hero({ ready }) {
  const hero = useRef(null);
  const card = useRef(null);
  const move = (e) => {
    const r = hero.current.getBoundingClientRect();
    hero.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.current.style.setProperty('--my', `${e.clientY - r.top}px`);
    const c = card.current.getBoundingClientRect();
    const x = (e.clientX - c.left) / c.width - 0.5, y = (e.clientY - c.top) / c.height - 0.5;
    card.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const leave = () => { card.current.style.transform = ''; };
  const fade = (d) => ({ initial: { opacity: 0, y: 24, filter: 'blur(8px)' }, animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}, transition: { delay: d, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } });
  return (
    <section id="home" className="hero" ref={hero} onMouseMove={move} onMouseLeave={leave}>
      <div className="hero-bg" aria-hidden="true">
        <i className="spot" /><i className="orb o1" /><i className="orb o2" /><i className="gridbg" />
        {dots.map((d, i) => <i key={i} className="mote" style={{ left: `${d.l}%`, top: `${d.t}%`, width: d.s, height: d.s, animationDuration: `${d.d + 4}s`, animationDelay: `-${i}s` }} />)}
      </div>
      <div className="container hero-in">
        <motion.div {...fade(0.1)}><div className="logo-tilt" ref={card}><Logo className="hero-logo" /></div></motion.div>
        <motion.p className="pill" {...fade(0.3)}><span className="dot" /> IT Solutions · {company.location}</motion.p>
        <h1 aria-label="Build. Secure. Innovate.">
          {slogan.map((w, i) => (
            <span className="mask" key={w} aria-hidden="true"><motion.span initial={{ y: '115%' }} animate={ready ? { y: 0 } : {}} transition={{ delay: 0.45 + i * 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>{w}&nbsp;</motion.span></span>
          ))}
          <span className="mask" aria-hidden="true"><motion.span className="accent" initial={{ y: '115%' }} animate={ready ? { y: 0 } : {}} transition={{ delay: 0.81, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>Innovate.</motion.span></span>
        </h1>
        <motion.p className="lead" {...fade(1.1)}>We design websites and software, install networks and CCTV, and protect systems for businesses in Zanzibar and beyond.</motion.p>
        <motion.div className="row center" {...fade(1.25)}>
          <a className="btn" href="#quote">Request a Quote <ArrowRight size={18} /></a>
          <a className="btn btn-soft" href={whatsappLink(generalInquiry)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>
        </motion.div>
      </div>
      <motion.div className="marquee" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.6 }} aria-label="Our services">
        <div className="track">{[...services, ...services].map((s, i) => <span key={i}>{s[1]}</span>)}</div>
      </motion.div>
    </section>
  );
}
