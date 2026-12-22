import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';

interface BackToTopProps {
  language: Language;
}

export const BackToTop: React.FC<BackToTopProps> = ({ language }) => {
  const [show, setShow] = useState(false);
  const label = TRANSLATIONS[language].backToTop;

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      title={label}
      className={`fixed bottom-5 end-5 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-[#168BFF]/35 bg-[#0D1C33]/90 text-[#55B7FF] shadow-lg shadow-[#071426]/30 backdrop-blur-md transition-all duration-200 hover:bg-[#168BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55B7FF] dark:border-[#55B7FF]/35 ${
        show
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
};
