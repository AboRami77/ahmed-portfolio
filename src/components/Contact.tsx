import React, { useState } from 'react';
import { AlertCircle, Mail, MessageCircle } from 'lucide-react';
import { Language, ProfileData } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { isValidEmail, stripHeaderInjection } from '../utils/storage';

interface ContactProps {
  language: Language;
  profile: ProfileData;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ language, profile }) => {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const t = TRANSLATIONS[language].contact;
  const isAr = language === 'ar';

  const buildMailtoHref = () => {
    const safeSubject =
      stripHeaderInjection(subject) || (isAr ? 'رسالة من موقعك الشخصي' : 'Portfolio Inquiry');
    const safeName = stripHeaderInjection(name);
    const safeEmail = isValidEmail(senderEmail) ? stripHeaderInjection(senderEmail) : '';
    const bodyLines = [
      message.trim().slice(0, 4000),
      '',
      safeName ? `— ${safeName}` : '',
      safeEmail ? `Reply to: ${safeEmail}` : '',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    return `mailto:${profile.email}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handlePrepareEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = stripHeaderInjection(name);
    const cleanEmail = stripHeaderInjection(senderEmail);
    const cleanSubject = stripHeaderInjection(subject);
    const cleanMessage = message.replace(/\0/g, '').trim();

    const errors: FieldErrors = {};
    if (!cleanName || cleanName.length < 2) {
      errors.name = isAr ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.';
    }
    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      errors.email = isAr
        ? 'يرجى إدخال عنوان بريد إلكتروني صحيح.'
        : 'Please enter a valid email address.';
    }
    if (cleanSubject.length > 200) {
      errors.subject = isAr
        ? 'يجب ألا يتجاوز الموضوع 200 حرف.'
        : 'Subject must be 200 characters or fewer.';
    }
    if (cleanMessage.length < 3) {
      errors.message = isAr
        ? 'يرجى كتابة رسالة لا تقل عن 3 أحرف.'
        : 'Please enter a message (at least 3 characters).';
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    window.location.href = buildMailtoHref();
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-b border-[#071426]/8 dark:border-[#D9E2EC]/10 bg-white/50 dark:bg-[#09182D]/60"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading number={t.label} title={t.title} subtitle={t.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal delayMs={40}>
              <div className="surface-card card-interactive rounded-2xl p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#5A6C82] dark:text-[#93A7BE]">
                      {t.emailLabel}
                    </p>
                    <p
                      className="mt-1 font-mono text-sm sm:text-[15px] font-medium text-[#071426] dark:text-white break-all"
                      dir="ltr"
                    >
                      {profile.email}
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="btn-tactile mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#168BFF] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0F7AE6] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.emailAction}</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={110}>
              <div className="surface-card card-interactive rounded-2xl p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#168BFF]/10 text-[#168BFF] dark:bg-[#168BFF]/15 dark:text-[#55B7FF]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#5A6C82] dark:text-[#93A7BE]">
                      {t.whatsappLabel}
                    </p>
                    <p
                      className="mt-1 font-mono text-sm sm:text-[15px] font-medium text-[#071426] dark:text-white tabular-nums"
                      dir="ltr"
                    >
                      {profile.phoneDisplay}
                    </p>
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#168BFF]/40 bg-[#168BFF]/10 px-5 py-2 text-xs font-semibold text-[#168BFF] hover:bg-[#168BFF] hover:text-white dark:border-[#55B7FF]/40 dark:bg-[#168BFF]/15 dark:text-[#55B7FF] dark:hover:bg-[#168BFF] dark:hover:text-white whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.whatsappAction}</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Static Email Compose Form (mailto + WhatsApp) */}
          <Reveal delayMs={140} className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#071426] dark:text-white">
                {t.formTitle}
              </h3>

              <div
                role="status"
                className="mt-4 flex items-start gap-3 rounded-xl border border-[#168BFF]/25 bg-[#168BFF]/8 p-4 text-xs sm:text-[13px] leading-relaxed text-[#334155] dark:border-[#55B7FF]/25 dark:bg-[#168BFF]/12 dark:text-[#D9E2EC]"
              >
                <AlertCircle
                  className="h-4 w-4 shrink-0 mt-0.5 text-[#168BFF] dark:text-[#55B7FF]"
                  aria-hidden="true"
                />
                <p>{t.formNotice}</p>
              </div>

              <form onSubmit={handlePrepareEmail} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#334155] dark:text-[#D9E2EC] mb-1.5"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder={t.namePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="w-full rounded-xl border border-[#071426]/12 bg-[#F6F8FC] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#5A6C82]/70 focus:border-[#168BFF] focus:outline-none focus:ring-2 focus:ring-[#168BFF]/20 dark:border-[#D9E2EC]/15 dark:bg-[#071426] dark:text-white dark:placeholder:text-[#93A7BE]/60"
                    />
                    {fieldErrors.name ? (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{fieldErrors.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#334155] dark:text-[#D9E2EC] mb-1.5"
                    >
                      {t.senderEmailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder={t.senderEmailPlaceholder}
                      dir="ltr"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="w-full rounded-xl border border-[#071426]/12 bg-[#F6F8FC] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#5A6C82]/70 focus:border-[#168BFF] focus:outline-none focus:ring-2 focus:ring-[#168BFF]/20 dark:border-[#D9E2EC]/15 dark:bg-[#071426] dark:text-white dark:placeholder:text-[#93A7BE]/60"
                    />
                    {fieldErrors.email ? (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{fieldErrors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#334155] dark:text-[#D9E2EC] mb-1.5"
                  >
                    {t.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={200}
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (fieldErrors.subject) setFieldErrors((p) => ({ ...p, subject: undefined }));
                    }}
                    placeholder={t.subjectPlaceholder}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className="w-full rounded-xl border border-[#071426]/12 bg-[#F6F8FC] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#5A6C82]/70 focus:border-[#168BFF] focus:outline-none focus:ring-2 focus:ring-[#168BFF]/20 dark:border-[#D9E2EC]/15 dark:bg-[#071426] dark:text-white dark:placeholder:text-[#93A7BE]/60"
                  />
                  {fieldErrors.subject ? (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{fieldErrors.subject}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#334155] dark:text-[#D9E2EC] mb-1.5"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={4000}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder={t.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="w-full rounded-xl border border-[#071426]/12 bg-[#F6F8FC] px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-[#5A6C82]/70 focus:border-[#168BFF] focus:outline-none focus:ring-2 focus:ring-[#168BFF]/20 dark:border-[#D9E2EC]/15 dark:bg-[#071426] dark:text-white dark:placeholder:text-[#93A7BE]/60 resize-y"
                  />
                  {fieldErrors.message ? (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{fieldErrors.message}</p>
                  ) : null}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#168BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F7AE6] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{t.prepareEmailBtn}</span>
                  </button>

                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#071426]/15 px-5 py-2.5 text-sm font-semibold text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/20 dark:text-white dark:hover:border-[#55B7FF]/50 dark:hover:text-[#55B7FF] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.whatsappDirectBtn}</span>
                  </a>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
