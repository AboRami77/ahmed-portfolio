import React from 'react';
import { ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { Language, ProfileData, SocialLink } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { isSafeHttpUrl } from '../utils/storage';

interface FooterProps {
  language: Language;
  profile: ProfileData;
  socialLinks: SocialLink[];
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  profile,
  socialLinks,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const isAr = language === 'ar';
  const validSocials = socialLinks.filter((s) => isSafeHttpUrl(s.url));

  const quickLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'education', label: t.nav.education },
    { id: 'skills', label: t.nav.skills },
    { id: 'interests', label: t.nav.interests },
    { id: 'certificates', label: t.nav.certificates },
    { id: 'journey', label: t.nav.journey },
    { id: 'cv', label: t.nav.cv },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#EEF3F9]/70 dark:bg-[#050E1B] py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#071426]/10 dark:border-[#D9E2EC]/10">
          {/* Identity */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="font-display text-lg font-bold text-[#071426] dark:text-white">
              {isAr ? profile.nameAr : profile.nameEn}
            </p>
            <p className="text-sm text-[#5A6C82] dark:text-[#93A7BE]">
              {isAr ? profile.titleAr : profile.titleEn}
            </p>
            <p className="text-xs text-[#5A6C82] dark:text-[#93A7BE]">
              {isAr ? profile.universityAr : profile.universityEn}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#071426] dark:text-white mb-4">
              {t.footer.quickLinks}
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {quickLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className="text-[#5A6C82] hover:text-[#168BFF] dark:text-[#93A7BE] dark:hover:text-[#55B7FF] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-[#071426] dark:text-white mb-3">
                {t.footer.contactHeading}
              </h3>
              <div className="space-y-2.5 text-xs">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-[#5A6C82] hover:text-[#168BFF] dark:text-[#93A7BE] dark:hover:text-[#55B7FF] transition-colors font-mono"
                  dir="ltr"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <a
                  href="https://wa.me/967736153229"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#5A6C82] hover:text-[#168BFF] dark:text-[#93A7BE] dark:hover:text-[#55B7FF] transition-colors font-mono tabular-nums"
                  dir="ltr"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{profile.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {validSocials.length > 0 ? (
              <div>
                <h3 className="text-xs font-semibold text-[#071426] dark:text-white mb-3">
                  {t.footer.socialHeading}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  {validSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5A6C82] hover:text-[#168BFF] dark:text-[#93A7BE] dark:hover:text-[#55B7FF] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#5A6C82] dark:text-[#93A7BE]">
          <p>{t.footer.copyright}</p>
          <p className="font-mono text-[11px] opacity-80" dir="ltr">
            {profile.locationEn}
          </p>
        </div>
      </div>
    </footer>
  );
};
