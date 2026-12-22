import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CONTENT } from './data/content.js';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import PortfolioSection from './components/PortfolioSection.jsx';
import TechStackStrip from './components/TechStackStrip.jsx';
import ProcessSection from './components/ProcessSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import FloatingActions from './components/FloatingActions.jsx';

export default function App() {
  const [lang, setLang] = useState('en');
  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ta' : 'en'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#020617] text-slate-100">
        <Navbar content={content} lang={lang} onToggleLang={toggleLang} />

        <main>
          <HeroSection content={content} />
          <ServicesSection content={content} />
          <PortfolioSection content={content} />
          <TechStackStrip content={content} />
          <ProcessSection content={content} />
          <AboutSection content={content} lang={lang} />
          <ContactSection content={content} />
        </main>

        <Footer content={content} />
        <FloatingActions content={content} />
      </div>
    </MotionConfig>
  );
}
