import React from 'react';
import { BookOpen, Compass, ExternalLink } from 'lucide-react';
import { JourneyMilestone, Language, ProfileData } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { isSafeHttpUrl } from '../utils/storage';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface JourneyProps {
  language: Language;
  journey: JourneyMilestone[];
  profile: ProfileData;
}

export const Journey: React.FC<JourneyProps> = ({ language, journey, profile }) => {
  const t = TRANSLATIONS[language].journey;
  const isAr = language === 'ar';

  const coursesDescription = isAr
    ? profile.learningResourcesDescriptionAr
    : profile.learningResourcesDescriptionEn;
  const careerObjective = isAr ? profile.careerObjectiveAr : profile.careerObjectiveEn;

  return (
    <section
      id="journey"
      className="py-20 sm:py-24 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10 bg-white/50 dark:bg-[#09182D]/60"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Existing Learning Journey Timeline */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-8 border-s border-[#071426]/12 dark:border-[#D9E2EC]/16 ps-7 sm:ps-9 ms-2">
              {journey.map((item, idx) => {
                const title = isAr
                  ? item.titleAr || item.titleEn
                  : item.titleEn || item.titleAr;
                const description = isAr
                  ? item.descriptionAr || item.descriptionEn
                  : item.descriptionEn || item.descriptionAr;

                return (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -start-[34px] sm:-start-[42px] top-1.5 flex h-3 w-3 rounded-full border-2 ${
                        item.isCurrent
                          ? 'animate-marker-glow border-[#168BFF] bg-[#168BFF] dark:border-[#55B7FF] dark:bg-[#55B7FF]'
                          : 'border-[#071426]/30 bg-white dark:border-[#D9E2EC]/40 dark:bg-[#071426]'
                      }`}
                    />
                    <Reveal variant="start" delayMs={idx * 90}>
                      <div className="surface-card card-interactive rounded-2xl p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#168BFF] dark:text-[#55B7FF] font-medium">
                          {item.isCurrent ? <span>{t.currentLabel}</span> : null}
                          {item.isCurrent && item.dateLabel ? (
                            <span aria-hidden="true" className="text-[#5A6C82] dark:text-[#93A7BE]">
                              ·
                            </span>
                          ) : null}
                          {item.dateLabel ? (
                            <span className="font-mono text-[#5A6C82] dark:text-[#93A7BE] tabular-nums">
                              {item.dateLabel}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-1.5 font-display text-lg font-semibold text-[#071426] dark:text-white leading-snug">
                          {title}
                        </h3>
                        {description ? (
                          <p className="mt-2 text-sm leading-relaxed text-[#5A6C82] dark:text-[#93A7BE]">
                            {description}
                          </p>
                        ) : null}
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Courses & Learning Resources (integrated inside Journey, no fake certificates) */}
          {profile.learningResources.length > 0 ? (
            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="surface-card card-interactive rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#071426] dark:text-white">
                    {t.coursesHeading}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#5A6C82] dark:text-[#93A7BE]">
                  {coursesDescription}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {profile.learningResources.map((resource) => {
                    const hasSafeUrl = Boolean(resource.url && isSafeHttpUrl(resource.url));
                    const desc = isAr ? resource.descriptionAr : resource.descriptionEn;
                    const displayName = isAr ? resource.nameAr : resource.name;

                    return (
                      <li
                        key={resource.id}
                        className="rounded-xl border border-[#071426]/8 bg-[#F6F8FC]/70 px-4 py-2.5 text-sm text-[#071426] dark:border-[#D9E2EC]/10 dark:bg-[#071426]/50 dark:text-[#D9E2EC]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#168BFF] dark:bg-[#55B7FF]"
                            />
                            {hasSafeUrl ? (
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[#071426] hover:text-[#168BFF] dark:text-[#D9E2EC] dark:hover:text-[#55B7FF] transition-colors truncate"
                                dir="ltr"
                              >
                                {displayName}
                              </a>
                            ) : (
                              <span className="font-medium truncate">{displayName}</span>
                            )}
                          </div>
                          {hasSafeUrl ? (
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${displayName} official website`}
                              className="shrink-0 text-[#5A6C82] hover:text-[#168BFF] dark:text-[#93A7BE] dark:hover:text-[#55B7FF] transition-colors"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                        {desc ? (
                          <p className="mt-1.5 ps-4.5 text-xs leading-relaxed text-[#5A6C82] dark:text-[#93A7BE]">
                            {desc}
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </div>

        {/* Career Objective (integrated near the end in matching navy/electric styling) */}
        {careerObjective ? (
          <Reveal delayMs={160} className="mt-10">
            <div className="surface-card rounded-2xl p-6 sm:p-8 border-s-4 border-s-[#168BFF] dark:border-s-[#55B7FF]">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF]">
                  <Compass className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#071426] dark:text-white">
                  {t.careerObjectiveHeading}
                </h3>
              </div>
              <p className="text-[15px] sm:text-base leading-[1.82] text-[#334155] dark:text-[#D9E2EC] max-w-4xl">
                {careerObjective}
              </p>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
};
