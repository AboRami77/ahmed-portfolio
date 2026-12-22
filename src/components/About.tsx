import React from 'react';
import { Language, ProfileData } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface AboutProps {
  language: Language;
  profile: ProfileData;
}

export const About: React.FC<AboutProps> = ({ language, profile }) => {
  const t = TRANSLATIONS[language].about;
  const isAr = language === 'ar';
  const paragraphs = isAr ? profile.aboutAr : profile.aboutEn;

  const languagesSummary = profile.languages
    .map((lang) =>
      isAr ? `${lang.nameAr} — ${lang.levelAr}` : `${lang.nameEn} — ${lang.levelEn}`
    )
    .join(' · ');

  const confirmedFacts = [
    {
      label: t.universityLabel,
      value: isAr ? profile.universityAr : profile.universityEn,
    },
    {
      label: t.levelLabel,
      value: isAr ? profile.academicLevelAr : profile.academicLevelEn,
    },
    {
      label: t.locationLabel,
      value: isAr ? profile.locationAr : profile.locationEn,
    },
    {
      label: t.languagesLabel,
      value: languagesSummary,
    },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <SectionHeading number={t.label} title={t.title} />
          </div>

          <Reveal delayMs={80} className="lg:col-span-8">
            <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.82] text-[#334155] dark:text-[#D9E2EC]">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#071426]/10 dark:border-[#D9E2EC]/12 pt-8">
              {confirmedFacts.map((item, idx) => (
                <Reveal key={item.label} delayMs={120 + idx * 60}>
                  <div className="space-y-1.5">
                    <dt className="text-xs font-medium text-[#5A6C82] dark:text-[#93A7BE]">
                      {item.label}
                    </dt>
                    <dd className="text-sm sm:text-[15px] font-semibold text-[#071426] dark:text-white">
                      {item.value}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
