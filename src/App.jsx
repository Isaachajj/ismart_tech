import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Loader from './components/Loader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import { About, Services, Projects, Team, Why, Process, CTA } from './components/Sections.jsx';
import { Contact, Quote } from './components/Forms.jsx';
import Footer from './components/Footer.jsx';
import { company, whatsappLink, generalInquiry } from './data/config.js';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ismart-theme', theme); } catch (e) { /* storage unavailable */ }
  }, [theme]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1900); return () => clearTimeout(t); }, []);
  return (
    <>
      <Loader show={loading} />
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero ready={!loading} />
        <About /><Services /><Process /><Projects /><Team /><Why /><Contact /><Quote /><CTA />
      </main>
      <Footer />
      <a className="wa-float" href={whatsappLink(generalInquiry)} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${company.name} on WhatsApp`}>
        <MessageCircle size={26} />
      </a>
    </>
  );
}
