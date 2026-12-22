import React, { useEffect, useState } from 'react';
import { Award, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { CertificateItem, Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { isSafeHttpUrl } from '../utils/storage';

interface CertificatesProps {
  language: Language;
  certificates: CertificateItem[];
}

export const Certificates: React.FC<CertificatesProps> = ({ language, certificates }) => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const t = TRANSLATIONS[language].certificates;

  // Defensive public-only guard so Draft certificates never render publicly
  const publishedCerts = certificates.filter((c) => c.publishState !== 'draft');

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

  return (
    <section
      id="certificates"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        {publishedCerts.length === 0 ? (
          <Reveal delayMs={60}>
            <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-14 sm:py-16 text-center">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] mb-4">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#071426] dark:text-white">
                {t.emptyTitle}
              </h3>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedCerts.map((cert, idx) => {
              const hasSafeFile = Boolean(cert.fileUrl && isSafeHttpUrl(cert.fileUrl));
              const isImage = hasSafeFile && cert.fileType === 'image';
              const isPdf = hasSafeFile && cert.fileType === 'pdf';

              return (
                <Reveal key={cert.id} delayMs={(idx % 3) * 70} className="h-full">
                  <article className="surface-card card-interactive group flex h-full flex-col rounded-2xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF] transition-transform duration-300 group-hover:scale-110">
                        {isPdf ? (
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Award className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[#071426] dark:text-white leading-snug">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#5A6C82] dark:text-[#93A7BE]">
                          {[cert.issuer, cert.issueDate].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                    </div>

                    {cert.description ? (
                      <p className="mt-4 text-sm leading-relaxed text-[#334155] dark:text-[#C5D2E0] line-clamp-3">
                        {cert.description}
                      </p>
                    ) : null}

                    {isImage ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="mt-5 overflow-hidden rounded-xl border border-[#071426]/10 dark:border-[#D9E2EC]/12 aspect-[16/10] w-full bg-[#0B192E]"
                      >
                        <img
                          src={cert.fileUrl}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-300"
                        />
                      </button>
                    ) : null}

                    {isPdf ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="mt-5 flex items-center gap-3 rounded-xl border border-[#071426]/10 dark:border-[#D9E2EC]/12 bg-[#F8FAFC] dark:bg-[#0B192E]/80 px-4 py-3 text-start transition-colors hover:border-[#168BFF]/50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#168BFF]/10 text-[#168BFF] dark:text-[#55B7FF]">
                          <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#071426] dark:text-white">
                            {cert.fileName || `${cert.title}.pdf`}
                          </p>
                          <p className="text-[11px] text-[#5A6C82] dark:text-[#93A7BE]">
                            {language === 'ar' ? 'معاينة مستند PDF' : 'Preview PDF document'}
                          </p>
                        </div>
                        <Eye className="h-4 w-4 shrink-0 text-[#168BFF] dark:text-[#55B7FF]" aria-hidden="true" />
                      </button>
                    ) : null}

                    <div className="mt-auto pt-5 flex flex-wrap items-center gap-4 border-t border-[#071426]/8 dark:border-[#D9E2EC]/10">
                      {isImage || isPdf ? (
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168BFF] dark:text-[#55B7FF] hover:underline"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.viewFile}</span>
                        </button>
                      ) : null}
                      {isPdf ? (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download={cert.fileName || `${cert.title}.pdf`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155] hover:text-[#168BFF] dark:text-[#D9E2EC] dark:hover:text-[#55B7FF]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.downloadPdf}</span>
                        </a>
                      ) : null}
                      {isSafeHttpUrl(cert.verificationUrl) ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155] hover:text-[#168BFF] dark:text-[#D9E2EC] dark:hover:text-[#55B7FF]"
                        >
                          <span>{t.verify}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {previewCert && isSafeHttpUrl(previewCert.fileUrl) ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          className="animate-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="animate-modal-enter surface-card relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-[#071426] dark:text-white">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-[#5A6C82] dark:text-[#93A7BE]">
                  {[previewCert.issuer, previewCert.issueDate].filter(Boolean).join(' · ')}
                </p>
                {previewCert.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#C5D2E0]">
                    {previewCert.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label={t.close}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#071426]/12 dark:border-[#D9E2EC]/15 text-[#334155] dark:text-[#D9E2EC] hover:text-[#071426] dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {previewCert.fileType === 'pdf' ? (
              <div className="space-y-3">
                <iframe
                  src={previewCert.fileUrl}
                  title={previewCert.title}
                  className="h-[68vh] w-full rounded-xl border border-[#071426]/12 dark:border-[#D9E2EC]/15 bg-white"
                />
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <a
                    href={previewCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={previewCert.fileName || `${previewCert.title}.pdf`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#168BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D76E0]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.downloadPdf}</span>
                  </a>
                </div>
              </div>
            ) : (
              <img
                src={previewCert.fileUrl}
                alt={previewCert.title}
                referrerPolicy="no-referrer"
                className="w-full rounded-xl object-contain max-h-[70vh] bg-[#0B192E]"
              />
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
};
