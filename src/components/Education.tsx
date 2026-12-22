import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Language, ProfileData } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface EducationProps {
  language: Language;
  profile: ProfileData;
}

export const Education: React.FC<EducationProps> = ({ language, profile }) => {
  const t = TRANSLATIONS[language].education;
  const isAr = language === 'ar';

  const degree = isAr ? profile.degreeAr : profile.degreeEn;
  const university = isAr ? profile.universityAr : profile.universityEn;
  const level = isAr ? profile.academicLevelAr : profile.academicLevelEn;
  const status = isAr ? profile.studyStatusAr : profile.studyStatusEn;

  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10 bg-white/50 dark:bg-[#09182D]/60"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        <Reveal delayMs={80}>
          <article className="surface-card card-interactive group rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071426] dark:text-white tracking-tight">
                    {degree}
                  </h3>
                  <p className="text-[15px] sm:text-base font-medium text-[#334155] dark:text-[#D9E2EC]">
                    {university}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t md:border-t-0 md:border-s border-[#071426]/10 dark:border-[#D9E2EC]/12 pt-5 md:pt-0 md:ps-8">
                <div>
                  <p className="text-xs text-[#5A6C82] dark:text-[#93A7BE]">{t.level}</p>
                  <p className="mt-1 text-sm font-semibold text-[#071426] dark:text-white">{level}</p>
                </div>
                <div>
                  <p className="text-xs text-[#5A6C82] dark:text-[#93A7BE]">{t.status}</p>
                  <p className="mt-1 text-sm font-semibold text-[#168BFF] dark:text-[#55B7FF]">
                    {status}
                  </p>
                </div>
              </div>
            </div>

            {profile.qualifications.length > 0 ? (
              <div className="mt-8 border-t border-[#071426]/10 dark:border-[#D9E2EC]/12 pt-6">
                <h4 className="text-xs font-semibold text-[#5A6C82] dark:text-[#93A7BE] mb-4">
                  {t.qualificationsHeading}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {profile.qualifications.map((qual) => (
                    <li
                      key={qual.id}
                      className="flex items-center gap-3 rounded-xl border border-[#071426]/8 bg-[#F6F8FC]/70 px-4 py-3 text-sm font-medium text-[#071426] dark:border-[#D9E2EC]/10 dark:bg-[#071426]/50 dark:text-[#D9E2EC]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-[#168BFF] dark:bg-[#55B7FF]"
                      />
                      <span>{isAr ? qual.titleAr : qual.titleEn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        </Reveal>
      </div>
    </section>
  );
};
