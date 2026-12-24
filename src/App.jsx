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

const STORAGE_KEY = 'sd-ai-studio-lang';

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(CONTENT, saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors (e.g. restricted private browsing)
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const content = CONTENT[lang] || CONTENT.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  const handleSelectLang = (nextLang) => {
    if (Object.prototype.hasOwnProperty.call(CONTENT, nextLang)) {
      setLang(nextLang);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#020617] text-slate-100">
        <Navbar content={content} lang={lang} onSelectLang={handleSelectLang} />

        <main>
          <HeroSection content={content} />
          <ServicesSection content={content} />
          <PortfolioSection content={content} />
          <TechStackStrip content={content} />
          <ProcessSection content={content} />
          <AboutSection content={content} />
          <ContactSection content={content} />
        </main>

        <Footer content={content} />
        <FloatingActions content={content} />
      </div>
    </MotionConfig>
  );
}
