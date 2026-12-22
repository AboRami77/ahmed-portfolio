import React, { useEffect, useState } from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import { Language, Theme } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  language: Language;
  theme: Theme;
  activeSection: string;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

const SECTION_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'interests',
  'certificates',
  'journey',
  'cv',
  'contact',
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  language,
  theme,
  activeSection,
  onToggleLanguage,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const t = TRANSLATIONS[language].nav;
  const isAr = language === 'ar';

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 16);
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navItems: { id: (typeof SECTION_IDS)[number]; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'education', label: t.education },
    { id: 'skills', label: t.skills },
    { id: 'interests', label: t.interests },
    { id: 'certificates', label: t.certificates },
    { id: 'journey', label: t.journey },
    { id: 'cv', label: t.cv },
    { id: 'contact', label: t.contact },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? 'surface-glass border-b shadow-sm shadow-[#071426]/5 dark:shadow-black/25'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full bg-gradient-to-r from-[#168BFF] via-[#55B7FF] to-[#168BFF] will-change-transform"
          style={{
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: isAr ? 'right center' : 'left center',
          }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-lg font-bold tracking-tight text-[#071426] dark:text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#168BFF] dark:hover:text-[#55B7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-sm"
        >
          {t.brand}
        </a>

        {/* Desktop Links (all 10 sections cleanly arranged on one line on xl+) */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-4 2xl:gap-6 min-w-0"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-sm ${
                  isActive
                    ? 'text-[#168BFF] dark:text-[#55B7FF]'
                    : 'text-[#334155] hover:text-[#071426] dark:text-[#D9E2EC]/80 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#168BFF] to-[#55B7FF] transition-transform duration-300 ease-out origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Controls: Language + Theme + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="btn-tactile inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#071426]/12 bg-white/70 px-3 text-xs font-semibold text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/15 dark:bg-[#0D1C33]/80 dark:text-[#D9E2EC] dark:hover:border-[#55B7FF]/50 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            aria-label={language === 'en' ? 'Switch language to Arabic' : 'التبديل إلى اللغة الإنجليزية'}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#071426]/12 bg-white/70 text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/15 dark:bg-[#0D1C33]/80 dark:text-[#D9E2EC] dark:hover:border-[#55B7FF]/50 dark:hover:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            aria-label={theme === 'dark' ? t.switchThemeLight : t.switchThemeDark}
            title={theme === 'dark' ? t.switchThemeLight : t.switchThemeDark}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 transition-transform duration-300" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-300" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-tactile inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#071426]/12 bg-white/70 text-[#071426] hover:border-[#168BFF]/50 dark:border-[#D9E2EC]/15 dark:bg-[#0D1C33]/80 dark:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.menuClose : t.menuOpen}
          >
            <span className="relative flex h-4 w-4 flex-col items-center justify-center" aria-hidden="true">
              <span
                className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-out ${
                  mobileOpen ? 'rotate-45 translate-y-0' : '-translate-y-[5px]'
                }`}
              />
              <span
                className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-opacity duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-out ${
                  mobileOpen ? '-rotate-45 translate-y-0' : 'translate-y-[5px]'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`xl:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#071426]/10 bg-white/95 backdrop-blur-lg dark:border-[#D9E2EC]/10 dark:bg-[#071426]/95 px-5 py-4"
          >
            <div className="mx-auto grid max-w-[1380px] grid-cols-2 sm:grid-cols-3 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#168BFF]/12 text-[#168BFF] dark:bg-[#168BFF]/18 dark:text-[#55B7FF]'
                        : 'text-[#334155] hover:bg-[#071426]/5 hover:text-[#071426] dark:text-[#D9E2EC] dark:hover:bg-white/5 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
