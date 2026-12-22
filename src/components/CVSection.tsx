import React, { useState } from 'react';
import { AlertCircle, Download, Loader2, Mail, Phone } from 'lucide-react';
import { InterestItem, Language, ProfileData, SkillCategory } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { isSafeHttpUrl } from '../utils/storage';
import { downloadBrandedCvPdf } from '../utils/generateCvPdf';

interface CVSectionProps {
  language: Language;
  profile: ProfileData;
  skills: SkillCategory[];
  interests: InterestItem[];
}

export const CVSection: React.FC<CVSectionProps> = ({
  language,
  profile,
  skills,
  interests,
}) => {
  const [downloadingLang, setDownloadingLang] = useState<Language | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const t = TRANSLATIONS[language].cv;
  const isAr = language === 'ar';

  const name = isAr ? profile.nameAr : profile.nameEn;
  const title = isAr ? profile.titleAr : profile.titleEn;
  const summary = isAr ? profile.cvSummaryAr : profile.cvSummaryEn;
  const degree = isAr ? profile.degreeAr : profile.degreeEn;
  const university = isAr ? profile.universityAr : profile.universityEn;
  const level = isAr ? profile.academicLevelAr : profile.academicLevelEn;
  const status = isAr ? profile.studyStatusAr : profile.studyStatusEn;
  const englishProf = isAr ? profile.englishProficiencyAr : profile.englishProficiencyEn;

  const hasCustomPdf = Boolean(profile.cvPdfDataUrl && isSafeHttpUrl(profile.cvPdfDataUrl));
  const altLang: Language = language === 'ar' ? 'en' : 'ar';

  const handleGeneratePdf = async (targetLang: Language) => {
    setDownloadError(null);
    setDownloadingLang(targetLang);
    try {
      await downloadBrandedCvPdf({
        language: targetLang,
        profile,
        skills,
        interests,
      });
    } catch {
      setDownloadError(
        isAr
          ? 'تعذر إنشاء ملف السيرة الذاتية حالياً. يرجى المحاولة مرة أخرى.'
          : 'Could not generate the CV PDF right now. Please try again.'
      );
    } finally {
      setDownloadingLang(null);
    }
  };

  return (
    <section
      id="cv"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        <Reveal delayMs={80}>
          <div className="surface-card rounded-2xl p-6 sm:p-10">
            {/* CV Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#071426]/10 dark:border-[#D9E2EC]/12">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#071426] dark:text-white tracking-tight">
                  {name}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-[#168BFF] dark:text-[#55B7FF]">
                  {title}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {hasCustomPdf && profile.cvPdfDataUrl ? (
                  <a
                    href={profile.cvPdfDataUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={profile.cvPdfFileName || 'Ahmed-Mubarak-AL-hazily-CV.pdf'}
                    className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#168BFF] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#168BFF]/20 hover:bg-[#0F7AE6] whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.downloadBtn}</span>
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={downloadingLang !== null}
                      onClick={() => handleGeneratePdf(language)}
                      className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#168BFF] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#168BFF]/20 hover:bg-[#0F7AE6] disabled:opacity-65 whitespace-nowrap"
                    >
                      {downloadingLang === language ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {downloadingLang === language ? t.generatingBtn : t.downloadBtn}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={downloadingLang !== null}
                      onClick={() => handleGeneratePdf(altLang)}
                      className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#071426]/15 bg-white/80 px-4 py-2.5 text-xs font-semibold text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] disabled:opacity-65 dark:border-[#D9E2EC]/20 dark:bg-[#0D1C33]/80 dark:text-[#D9E2EC] dark:hover:border-[#55B7FF]/50 dark:hover:text-[#55B7FF] whitespace-nowrap"
                    >
                      {downloadingLang === altLang ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{t.downloadAltBtn}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {downloadError ? (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs sm:text-sm text-red-700 dark:text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{downloadError}</p>
              </div>
            ) : null}

            {/* CV Body Grid */}
            <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-9">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#071426] dark:text-white mb-3">
                    {t.summaryHeading}
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#334155] dark:text-[#D9E2EC]">
                    {summary}
                  </p>
                </div>

                <div className="border-t border-[#071426]/8 dark:border-[#D9E2EC]/10 pt-7">
                  <h4 className="font-display text-sm font-semibold text-[#071426] dark:text-white mb-3">
                    {t.educationHeading}
                  </h4>
                  <p className="text-[15px] font-semibold text-[#071426] dark:text-white">
                    {degree}
                  </p>
                  <p className="mt-1 text-sm text-[#5A6C82] dark:text-[#93A7BE]">
                    {university} · {level} · {status}
                  </p>
                  {profile.qualifications.length > 0 ? (
                    <ul className="mt-3 space-y-1.5 text-sm text-[#334155] dark:text-[#D9E2EC]">
                      {profile.qualifications.map((q) => (
                        <li key={q.id}>{isAr ? q.titleAr : q.titleEn}</li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="mt-3 text-sm text-[#334155] dark:text-[#D9E2EC]">
                    {t.englishLabel}: <span className="font-medium">{englishProf}</span>
                  </p>
                </div>

                <div className="border-t border-[#071426]/8 dark:border-[#D9E2EC]/10 pt-7">
                  <h4 className="font-display text-sm font-semibold text-[#071426] dark:text-white mb-3">
                    {t.skillsHeading}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                    {skills.map((cat) => (
                      <div key={cat.id}>
                        <p className="font-medium text-[#071426] dark:text-white">
                          {isAr ? cat.titleAr : cat.titleEn}
                        </p>
                        {cat.entries.length > 0 ? (
                          <p className="text-xs text-[#5A6C82] dark:text-[#93A7BE] mt-0.5">
                            {cat.entries.map((e) => e.name).join(' · ')}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-9 lg:border-s lg:border-[#071426]/10 dark:lg:border-[#D9E2EC]/12 lg:ps-10">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#071426] dark:text-white mb-3">
                    {t.interestsHeading}
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#334155] dark:text-[#D9E2EC]">
                    {interests.map((item) => (
                      <li key={item.id}>{isAr ? item.titleAr : item.titleEn}</li>
                    ))}
                  </ul>
                </div>

                {profile.languages.length > 0 ? (
                  <div className="border-t border-[#071426]/8 dark:border-[#D9E2EC]/10 pt-7">
                    <h4 className="font-display text-sm font-semibold text-[#071426] dark:text-white mb-3">
                      {t.languagesHeading}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#334155] dark:text-[#D9E2EC]">
                      {profile.languages.map((lang) => (
                        <li key={lang.id}>
                          {isAr
                            ? `${lang.nameAr} — ${lang.levelAr}`
                            : `${lang.nameEn} — ${lang.levelEn}`}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="border-t border-[#071426]/8 dark:border-[#D9E2EC]/10 pt-7">
                  <h4 className="font-display text-sm font-semibold text-[#071426] dark:text-white mb-3">
                    {t.contactHeading}
                  </h4>
                  <div className="space-y-3 text-sm">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-2.5 text-[#334155] hover:text-[#168BFF] dark:text-[#D9E2EC] dark:hover:text-[#55B7FF] transition-colors font-mono"
                      dir="ltr"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-[#168BFF] dark:text-[#55B7FF]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{profile.email}</span>
                    </a>
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-[#334155] hover:text-[#168BFF] dark:text-[#D9E2EC] dark:hover:text-[#55B7FF] transition-colors font-mono tabular-nums"
                      dir="ltr"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#168BFF] dark:text-[#55B7FF]"
                        aria-hidden="true"
                      />
                      <span>{profile.phoneDisplay}</span>
                    </a>
                    <p className="text-xs text-[#5A6C82] dark:text-[#93A7BE]">
                      {isAr ? profile.locationAr : profile.locationEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
