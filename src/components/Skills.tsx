import React from 'react';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Layers,
  Network,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { Language, SkillCategory, SkillCategoryId } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface SkillsProps {
  language: Language;
  skills: SkillCategory[];
}

const CATEGORY_ICONS: Record<SkillCategoryId, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  web: Globe,
  tools: Wrench,
  concepts: Layers,
  mobile: Smartphone,
  database: Database,
  networking: Network,
  ai: BrainCircuit,
};

export const Skills: React.FC<SkillsProps> = ({ language, skills }) => {
  const t = TRANSLATIONS[language].skills;
  const isAr = language === 'ar';

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${skills.length === 4 ? '' : 'lg:grid-cols-3'} gap-6`}
        >
          {skills.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const title = isAr ? category.titleAr : category.titleEn;
            const description = isAr ? category.descriptionAr : category.descriptionEn;

            return (
              <Reveal key={category.id} delayMs={(idx % 3) * 70} className="h-full">
                <article className="surface-card card-interactive group flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] mb-5 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#071426] dark:text-white tracking-tight">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A6C82] dark:text-[#93A7BE]">
                    {description}
                  </p>

                  {category.entries.length > 0 ? (
                    <div className="mt-5 pt-4 border-t border-[#071426]/8 dark:border-[#D9E2EC]/10 space-y-1.5 text-sm">
                      {category.entries.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between gap-3 text-[#334155] dark:text-[#D9E2EC]"
                        >
                          <span className="font-medium truncate">{entry.name}</span>
                          {entry.level ? (
                            <span className="text-xs text-[#5A6C82] dark:text-[#93A7BE] shrink-0">
                              {entry.level}
                            </span>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
