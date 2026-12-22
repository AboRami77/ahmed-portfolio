import React from 'react';
import { Code2, Cpu, Database, Layers, LayoutTemplate, Share2, Workflow } from 'lucide-react';
import { InterestItem, Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface InterestsProps {
  language: Language;
  interests: InterestItem[];
}

const INTEREST_ICONS: Record<InterestItem['icon'], React.ComponentType<{ className?: string }>> = {
  'web-mobile': Layers,
  frontend: LayoutTemplate,
  programming: Code2,
  automation: Workflow,
  ai: Cpu,
  database: Database,
  network: Share2,
};

export const Interests: React.FC<InterestsProps> = ({ language, interests }) => {
  const t = TRANSLATIONS[language].interests;
  const isAr = language === 'ar';

  return (
    <section
      id="interests"
      className="py-20 sm:py-24 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10 bg-white/50 dark:bg-[#09182D]/60"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interests.map((item, idx) => {
            const Icon = INTEREST_ICONS[item.icon] ?? Layers;
            const title = isAr ? item.titleAr : item.titleEn;
            const description = isAr ? item.descriptionAr : item.descriptionEn;

            return (
              <Reveal key={item.id} delayMs={(idx % 2) * 80} className="h-full">
                <article className="surface-card card-interactive group flex h-full items-start gap-5 rounded-2xl p-6 sm:p-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="space-y-2 min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#168BFF] dark:text-[#55B7FF] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#071426] dark:text-white leading-snug">
                        {title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5A6C82] dark:text-[#93A7BE]">
                      {description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
