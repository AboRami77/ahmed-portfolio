import { useEffect, useState } from 'react';
import { Language, Theme } from './types/portfolio';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultPortfolio';
import { loadLanguage, loadTheme, saveLanguage, saveTheme } from './utils/storage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Interests } from './components/Interests';
import { Certificates } from './components/Certificates';
import { Journey } from './components/Journey';
import { CVSection } from './components/CVSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'education',
  'skills',
  'interests',
  'certificates',
  'journey',
  'cv',
  'contact',
];

export default function App() {
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [activeSection, setActiveSection] = useState<string>('home');

  const data = DEFAULT_PORTFOLIO_DATA;

  // Sync HTML lang, dir, and title when language changes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title =
      language === 'ar'
        ? `${data.profile.nameAr} — ${data.profile.titleAr}`
        : `${data.profile.nameEn} — ${data.profile.titleEn}`;
    saveLanguage(language);
  }, [
    language,
    data.profile.nameAr,
    data.profile.nameEn,
    data.profile.titleAr,
    data.profile.titleEn,
  ]);

  // Sync dark/light class on <html>
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Scroll spy for active nav indicator on public site
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#071426] transition-colors duration-200 dark:bg-[#071426] dark:text-white">
      <Navbar
        language={language}
        theme={theme}
        activeSection={activeSection}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigate={handleNavigateSection}
      />

      <main>
        <Hero language={language} profile={data.profile} onNavigate={handleNavigateSection} />
        <About language={language} profile={data.profile} />
        <Education language={language} profile={data.profile} />
        <Skills language={language} skills={data.skills} />
        <Interests language={language} interests={data.interests} />
        <Certificates language={language} certificates={data.certificates} />
        <Journey language={language} journey={data.journey} profile={data.profile} />
        <CVSection
          language={language}
          profile={data.profile}
          skills={data.skills}
          interests={data.interests}
        />
        <Contact language={language} profile={data.profile} />
      </main>

      <Footer
        language={language}
        profile={data.profile}
        socialLinks={data.socialLinks}
        onNavigate={handleNavigateSection}
      />

      <BackToTop language={language} />
    </div>
  );
}
