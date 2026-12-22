import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FolderOpen, Github, RotateCcw, Search, SearchX, Tag, X } from 'lucide-react';
import { Language, ProjectItem } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { isSafeHttpUrl } from '../utils/storage';

interface ProjectsProps {
  language: Language;
  projects: ProjectItem[];
}

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase();
}

export const Projects: React.FC<ProjectsProps> = ({ language, projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const t = TRANSLATIONS[language].projects;
  const isAr = language === 'ar';

  const statusLabel = (status: ProjectItem['status']) =>
    status === 'completed'
      ? isAr
        ? 'مكتمل'
        : 'Completed'
      : isAr
        ? 'قيد التطوير'
        : 'In Progress';

  const projectTitle = (project: ProjectItem) =>
    isAr ? project.nameAr || project.nameEn : project.nameEn || project.nameAr;

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.publishState === 'published'),
    [projects]
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(publishedProjects.map((p) => p.category.trim()).filter(Boolean))
    );
    return ['ALL', ...unique];
  }, [publishedProjects]);

  // Deduplicated technology tags (case-insensitive) with usage counts across published projects
  const techTags = useMemo(() => {
    const tagMap = new Map<string, { label: string; key: string; count: number }>();
    for (const project of publishedProjects) {
      const seenInProject = new Set<string>();
      for (const raw of project.technologies) {
        const clean = raw.trim();
        const key = normalizeTag(clean);
        if (!key || seenInProject.has(key)) continue;
        seenInProject.add(key);
        const existing = tagMap.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          tagMap.set(key, { label: clean, key, count: 1 });
        }
      }
    }
    return Array.from(tagMap.values()).sort(
      (a, b) => b.count - a.count || a.label.localeCompare(b.label)
    );
  }, [publishedProjects]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return publishedProjects.filter((project) => {
      if (selectedCategory !== 'ALL' && project.category.trim() !== selectedCategory) {
        return false;
      }

      if (selectedTags.length > 0) {
        const projectTagKeys = new Set(project.technologies.map(normalizeTag).filter(Boolean));
        if (!selectedTags.every((tagKey) => projectTagKeys.has(tagKey))) {
          return false;
        }
      }

      if (trimmedQuery) {
        const haystack = [
          project.nameEn,
          project.nameAr,
          project.category,
          project.shortDescriptionEn,
          project.shortDescriptionAr,
          project.fullDescriptionEn,
          project.fullDescriptionAr,
          ...project.technologies,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(trimmedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [publishedProjects, selectedCategory, selectedTags, trimmedQuery]);

  const hasActiveFilters =
    selectedCategory !== 'ALL' || selectedTags.length > 0 || trimmedQuery.length > 0;

  const toggleTag = (rawTag: string, closeModal = false) => {
    const key = normalizeTag(rawTag);
    if (!key) return;
    setSelectedTags((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
    if (closeModal) setActiveProject(null);
  };

  const resetAllFilters = () => {
    setSelectedCategory('ALL');
    setSelectedTags([]);
    setSearchQuery('');
  };

  // Prune stale category / tag selections if published projects update dynamically
  useEffect(() => {
    if (selectedCategory !== 'ALL' && !categories.includes(selectedCategory)) {
      setSelectedCategory('ALL');
    }
  }, [categories, selectedCategory]);

  useEffect(() => {
    const validKeys = new Set(techTags.map((tag) => tag.key));
    setSelectedTags((prev) => {
      const next = prev.filter((key) => validKeys.has(key));
      return next.length === prev.length ? prev : next;
    });
  }, [techTags]);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const resultsSummary = t.showingResults
    .replace('{count}', String(filteredProjects.length))
    .replace('{total}', String(publishedProjects.length));

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        {/* Interactive Search & Filter Controls (only displayed when published projects exist) */}
        {publishedProjects.length > 0 ? (
          <Reveal delayMs={40} className="mb-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              {/* Live Search Field */}
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6C82] dark:text-[#93A7BE]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  maxLength={120}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchLabel}
                  className="w-full rounded-xl border border-[#071426]/12 bg-white/85 py-2.5 ps-10 pe-10 text-sm text-[#071426] placeholder:text-[#5A6C82]/75 transition-colors focus:border-[#168BFF] focus:outline-none focus:ring-2 focus:ring-[#168BFF]/20 dark:border-[#D9E2EC]/15 dark:bg-[#0D1C33]/85 dark:text-white dark:placeholder:text-[#93A7BE]/65"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.clearSearch}
                    className="absolute end-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5A6C82] transition-colors hover:bg-[#071426]/5 hover:text-[#071426] dark:text-[#93A7BE] dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              {/* Category Filter Tabs */}
              {categories.length > 1 ? (
                <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#071426]/10 bg-white/75 p-1 dark:border-[#D9E2EC]/12 dark:bg-[#0D1C33]/80">
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(cat)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#168BFF] text-white shadow-sm'
                            : 'text-[#5A6C82] hover:text-[#071426] dark:text-[#93A7BE] dark:hover:text-white'
                        }`}
                      >
                        {cat === 'ALL' ? t.filterAll : cat}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Technology Tag Filter Bar */}
            {techTags.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6C82] dark:text-[#93A7BE] me-1">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.filterByTech}</span>
                </span>
                {techTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag.key);
                  return (
                    <button
                      key={tag.key}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleTag(tag.label)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] ${
                        isSelected
                          ? 'border-[#168BFF] bg-[#168BFF] text-white shadow-sm shadow-[#168BFF]/25'
                          : 'border-[#071426]/12 bg-white/70 text-[#334155] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/14 dark:bg-[#0D1C33]/75 dark:text-[#D9E2EC] dark:hover:border-[#55B7FF]/50 dark:hover:text-[#55B7FF]'
                      }`}
                    >
                      <span dir="ltr">{tag.label}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isSelected ? 'text-white/85' : 'text-[#5A6C82] dark:text-[#93A7BE]'
                        }`}
                      >
                        {tag.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Active Filters Summary Bar */}
            {hasActiveFilters ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#071426]/8 pt-3 text-xs dark:border-[#D9E2EC]/10">
                <p className="font-mono text-[#5A6C82] dark:text-[#93A7BE] tabular-nums">
                  {resultsSummary}
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#168BFF] transition-colors hover:text-[#0F7AE6] dark:text-[#55B7FF] dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.clearFilters}</span>
                </button>
              </div>
            ) : null}
          </Reveal>
        ) : null}

        {publishedProjects.length === 0 ? (
          <Reveal delayMs={60}>
            <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-16 sm:py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] mb-5">
                <FolderOpen className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#071426] dark:text-white">
                {t.emptyTitle}
              </h3>
            </div>
          </Reveal>
        ) : filteredProjects.length === 0 ? (
          <Reveal delayMs={40}>
            <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-14 sm:py-16 text-center">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] mb-4">
                <SearchX className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#071426] dark:text-white">
                {t.noMatchesTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#5A6C82] dark:text-[#93A7BE]">
                {t.noMatchesSubtitle}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="btn-tactile mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#168BFF] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0F7AE6]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.clearFilters}</span>
              </button>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const title = projectTitle(project);
              const shortDesc = isAr
                ? project.shortDescriptionAr || project.shortDescriptionEn
                : project.shortDescriptionEn || project.shortDescriptionAr;
              return (
                <Reveal key={project.id} delayMs={(idx % 3) * 70} className="h-full">
                  <article className="surface-card card-interactive group flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3F9] dark:bg-[#0B192E]">
                      {project.imageUrl && isSafeHttpUrl(project.imageUrl) ? (
                        <img
                          src={project.imageUrl}
                          alt={title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#5A6C82] dark:text-[#93A7BE]">
                          <FolderOpen className="h-8 w-8 opacity-50" aria-hidden="true" />
                          <span className="text-xs">{t.noImage}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs text-[#5A6C82] dark:text-[#93A7BE]">
                        {project.category ? <span>{project.category}</span> : null}
                        {project.category ? <span aria-hidden="true">·</span> : null}
                        <span>{statusLabel(project.status)}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-[#071426] dark:text-white leading-snug">
                        {title}
                      </h3>

                      {shortDesc ? (
                        <p className="mt-2 text-sm leading-relaxed text-[#5A6C82] dark:text-[#93A7BE] line-clamp-3">
                          {shortDesc}
                        </p>
                      ) : null}

                      {project.technologies.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => {
                            const key = normalizeTag(tech);
                            if (!key) return null;
                            const isSelected = selectedTags.includes(key);
                            return (
                              <button
                                key={tech}
                                type="button"
                                dir="ltr"
                                aria-pressed={isSelected}
                                onClick={() => toggleTag(tech)}
                                className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                  isSelected
                                    ? 'border-[#168BFF] bg-[#168BFF]/15 text-[#168BFF] dark:border-[#55B7FF] dark:bg-[#168BFF]/25 dark:text-[#55B7FF]'
                                    : 'border-[#071426]/10 bg-[#F6F8FC] text-[#334155] hover:border-[#168BFF]/45 hover:text-[#168BFF] dark:border-[#D9E2EC]/12 dark:bg-[#071426]/60 dark:text-[#D9E2EC]/85 dark:hover:border-[#55B7FF]/45 dark:hover:text-[#55B7FF]'
                                }`}
                              >
                                {tech.trim()}
                              </button>
                            );
                          })}
                        </div>
                      ) : null}

                      <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#071426]/8 dark:border-[#D9E2EC]/10">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-xs font-semibold text-[#168BFF] hover:text-[#0F7AE6] dark:text-[#55B7FF] dark:hover:text-white transition-colors"
                        >
                          {t.viewDetails}
                        </button>

                        <div className="flex items-center gap-3">
                          {isSafeHttpUrl(project.githubUrl) ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${title} GitHub`}
                              className="text-[#5A6C82] hover:text-[#071426] dark:text-[#93A7BE] dark:hover:text-white transition-colors"
                            >
                              <Github className="h-4 w-4" aria-hidden="true" />
                            </a>
                          ) : null}
                          {isSafeHttpUrl(project.liveDemoUrl) ? (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${title} Live Demo`}
                              className="text-[#5A6C82] hover:text-[#168BFF] dark:text-[#93A7BE] dark:hover:text-[#55B7FF] transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={projectTitle(activeProject)}
          className="animate-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/75 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="animate-modal-enter surface-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label={t.close}
              className="absolute top-5 end-5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#071426]/12 text-[#334155] hover:text-[#071426] dark:border-[#D9E2EC]/15 dark:text-[#D9E2EC] dark:hover:text-white transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="pe-10">
              <div className="flex items-center gap-2 text-xs text-[#5A6C82] dark:text-[#93A7BE]">
                {activeProject.category ? <span>{activeProject.category}</span> : null}
                {activeProject.category ? <span aria-hidden="true">·</span> : null}
                <span>{statusLabel(activeProject.status)}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#071426] dark:text-white">
                {projectTitle(activeProject)}
              </h3>
            </div>

            {activeProject.imageUrl && isSafeHttpUrl(activeProject.imageUrl) ? (
              <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B192E]">
                <img
                  src={activeProject.imageUrl}
                  alt={projectTitle(activeProject)}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}

            <p className="mt-6 text-[15px] leading-relaxed text-[#334155] dark:text-[#D9E2EC] whitespace-pre-line">
              {isAr
                ? activeProject.fullDescriptionAr ||
                  activeProject.fullDescriptionEn ||
                  activeProject.shortDescriptionAr ||
                  activeProject.shortDescriptionEn
                : activeProject.fullDescriptionEn ||
                  activeProject.fullDescriptionAr ||
                  activeProject.shortDescriptionEn ||
                  activeProject.shortDescriptionAr}
            </p>

            {activeProject.technologies.length > 0 ? (
              <div className="mt-6 border-t border-[#071426]/10 dark:border-[#D9E2EC]/12 pt-5">
                <p className="text-xs font-semibold text-[#5A6C82] dark:text-[#93A7BE]">
                  {t.technologies}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => {
                    const key = normalizeTag(tech);
                    if (!key) return null;
                    const isSelected = selectedTags.includes(key);
                    return (
                      <button
                        key={tech}
                        type="button"
                        dir="ltr"
                        aria-pressed={isSelected}
                        onClick={() => toggleTag(tech, true)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-[#168BFF] bg-[#168BFF] text-white'
                            : 'border-[#071426]/12 bg-[#F6F8FC] text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/15 dark:bg-[#071426] dark:text-[#D9E2EC] dark:hover:border-[#55B7FF]/50 dark:hover:text-[#55B7FF]'
                        }`}
                      >
                        {tech.trim()}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {isSafeHttpUrl(activeProject.githubUrl) ? (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex h-10 items-center gap-2 rounded-xl border border-[#071426]/15 px-4 text-xs font-semibold text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/20 dark:text-white dark:hover:border-[#55B7FF]/50 dark:hover:text-[#55B7FF]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.githubLink}</span>
                </a>
              ) : null}
              {isSafeHttpUrl(activeProject.liveDemoUrl) ? (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex h-10 items-center gap-2 rounded-xl bg-[#168BFF] px-4 text-xs font-semibold text-white hover:bg-[#0F7AE6]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t.liveDemoLink}</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
