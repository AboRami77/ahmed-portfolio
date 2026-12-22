import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, Mail, User } from 'lucide-react';
import { Language, ProfileData } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';

interface HeroProps {
  language: Language;
  profile: ProfileData;
  onNavigate: (sectionId: string) => void;
}

interface TiltState {
  rx: number;
  ry: number;
  gx: number;
  gy: number;
}

const DEFAULT_TILT: TiltState = { rx: 0, ry: 0, gx: 50, gy: 35 };

export const Hero: React.FC<HeroProps> = ({ language, profile, onNavigate }) => {
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState<TiltState>(DEFAULT_TILT);
  const [motionAllowed, setMotionAllowed] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language].hero;
  const isAr = language === 'ar';

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionAllowed(!mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionAllowed || e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    // Subtle ±5 deg tilt for realistic depth without distorting facial features
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt(DEFAULT_TILT);
  };

  const displayName = isAr ? profile.nameAr : profile.nameEn;
  const displayTitle = isAr ? profile.titleAr : profile.titleEn;
  const displayTagline = isAr ? profile.taglineAr : profile.taglineEn;
  const universityLine = isAr
    ? `${profile.universityAr} · ${profile.academicLevelAr}`
    : `${profile.universityEn} · ${profile.academicLevelEn}`;

  const isUploadedCrop =
    profile.portraitCropMode === 'uploaded-cropped' &&
    profile.portraitUrl.includes('___________________________f61b720b');

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#071426]/8 dark:border-[#D9E2EC]/10"
    >
      {/* Subtle architectural grid & controlled blue atmospheric lighting */}
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[540px] w-[960px] rounded-full bg-[#168BFF]/12 dark:bg-[#168BFF]/16 blur-[120px] animate-ambient-1"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 end-0 h-[360px] w-[420px] rounded-full bg-[#55B7FF]/10 dark:bg-[#168BFF]/10 blur-[100px] animate-ambient-2"
        aria-hidden="true"
      />

      {/* Delicate abstract network constellation lines with gently drifting nodes */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.24] dark:opacity-[0.3]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="netLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#168BFF" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#55B7FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#168BFF" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <line x1="8%" y1="18%" x2="26%" y2="34%" stroke="url(#netLine)" strokeWidth="1" />
        <line x1="26%" y1="34%" x2="18%" y2="72%" stroke="url(#netLine)" strokeWidth="1" />
        <line x1="74%" y1="16%" x2="90%" y2="36%" stroke="url(#netLine)" strokeWidth="1" />
        <line x1="90%" y1="36%" x2="82%" y2="78%" stroke="url(#netLine)" strokeWidth="1" />
        <circle cx="26%" cy="34%" r="2.5" fill="#55B7FF" fillOpacity="0.55" className="animate-float-slow" />
        <circle cx="74%" cy="16%" r="2" fill="#168BFF" fillOpacity="0.55" className="animate-float-delayed" />
        <circle cx="90%" cy="36%" r="2.5" fill="#55B7FF" fillOpacity="0.45" className="animate-float-slow" />
        <circle cx="18%" cy="72%" r="2" fill="#168BFF" fillOpacity="0.4" className="animate-float-delayed" />
        <circle cx="52%" cy="12%" r="1.8" fill="#55B7FF" fillOpacity="0.4" className="animate-float-delayed" />
        <circle cx="44%" cy="84%" r="2" fill="#168BFF" fillOpacity="0.35" className="animate-float-slow" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Primary Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-start">
            <p className="animate-stagger-1 text-sm font-medium text-[#168BFF] dark:text-[#55B7FF] mb-4 tracking-wide">
              {universityLine}
            </p>

            <div className="animate-stagger-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#071426] dark:text-white leading-[1.12] text-balance">
                {displayName}
              </h1>
              <div
                aria-hidden="true"
                className="animate-underline-draw mt-3 h-[3px] w-28 sm:w-36 rounded-full bg-gradient-to-r from-[#168BFF] via-[#55B7FF] to-transparent"
              />
            </div>

            <p className="animate-stagger-3 mt-5 text-lg sm:text-xl font-medium text-[#334155] dark:text-[#D9E2EC]">
              {displayTitle}
            </p>

            <p className="animate-stagger-4 mt-6 max-w-xl text-base sm:text-[17px] leading-[1.7] text-[#5A6C82] dark:text-[#93A7BE] text-balance">
              {displayTagline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-stagger-5 mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('skills')}
                className="btn-tactile group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#168BFF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#168BFF]/25 hover:bg-[#0F7AE6] hover:shadow-xl hover:shadow-[#168BFF]/35 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55B7FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071426]"
              >
                <span>{t.exploreWork}</span>
                {isAr ? (
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#071426]/15 bg-white/80 px-6 py-3 text-sm font-semibold text-[#071426] hover:border-[#168BFF]/50 hover:text-[#168BFF] dark:border-[#D9E2EC]/20 dark:bg-[#0D1C33]/80 dark:text-white dark:hover:border-[#55B7FF]/60 dark:hover:text-[#55B7FF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.contactMe}</span>
              </button>
            </div>

            {/* Subtle inline contact shortcut row (zero fake statistics) */}
            <div className="animate-stagger-6 mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#071426]/10 dark:border-[#D9E2EC]/12 pt-6 text-xs sm:text-sm text-[#5A6C82] dark:text-[#93A7BE]">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#168BFF] dark:hover:text-[#55B7FF] transition-colors font-mono"
                dir="ltr"
              >
                {profile.email}
                <ArrowDownRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#168BFF] dark:hover:text-[#55B7FF] transition-colors font-mono tabular-nums"
                dir="ltr"
              >
                {profile.phoneDisplay}
                <ArrowDownRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3D-Inspired Animated Portrait Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-portrait-enter">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="portrait-stage relative w-full max-w-[330px] sm:max-w-[360px]"
            >
              <div className="portrait-float-wrap relative">
                {/* Soft dual-tone blue & silver ambient lighting halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-[44px] bg-gradient-to-tr from-[#168BFF]/22 via-[#55B7FF]/12 to-[#D9E2EC]/18 dark:from-[#168BFF]/30 dark:via-[#55B7FF]/16 dark:to-[#D9E2EC]/12 blur-2xl animate-portrait-glow"
                />

                {/* Subtle drifting light particles around the frame */}
                <span
                  aria-hidden="true"
                  className="portrait-particle-1 pointer-events-none absolute -top-3 start-8 h-2 w-2 rounded-full bg-[#55B7FF] shadow-[0_0_12px_rgba(85,183,255,0.9)]"
                />
                <span
                  aria-hidden="true"
                  className="portrait-particle-2 pointer-events-none absolute top-14 -end-4 h-1.5 w-1.5 rounded-full bg-[#D9E2EC] shadow-[0_0_10px_rgba(217,226,236,0.9)]"
                />
                <span
                  aria-hidden="true"
                  className="portrait-particle-3 pointer-events-none absolute bottom-16 -start-3.5 h-1.5 w-1.5 rounded-full bg-[#168BFF] shadow-[0_0_10px_rgba(22,139,255,0.9)]"
                />
                <span
                  aria-hidden="true"
                  className="portrait-particle-4 pointer-events-none absolute -bottom-2.5 end-12 h-2 w-2 rounded-full bg-[#55B7FF]/90 shadow-[0_0_12px_rgba(85,183,255,0.85)]"
                />

                {/* Subtle depth offset hairline frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[34px] border border-[#168BFF]/20 dark:border-[#55B7FF]/24 bg-gradient-to-br from-[#55B7FF]/6 via-transparent to-[#D9E2EC]/6"
                  style={{
                    transform: motionAllowed
                      ? `rotateX(${(tilt.rx * 0.55).toFixed(2)}deg) rotateY(${(tilt.ry * 0.55).toFixed(2)}deg) translateZ(-22px)`
                      : undefined,
                    transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                {/* Tiltable 3D-inspired portrait bezel */}
                <div
                  className="portrait-tilt-card relative rounded-[28px] p-[1.5px] portrait-rim-outline"
                  style={{
                    transform: motionAllowed
                      ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
                      : undefined,
                  }}
                >
                  {/* Animated blue & silver edge rim light */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
                  >
                    <div className="portrait-orbit-ring absolute -inset-[45%]" />
                  </div>

                  {/* Inner Portrait Container (exact real photograph, zero distortion) */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26.5px] bg-[#0B1E38]">
                    {imageError || !profile.portraitUrl ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1E38] to-[#111827] text-[#D9E2EC]">
                        <User className="h-14 w-14 opacity-50" aria-hidden="true" />
                        <span className="text-xs font-medium opacity-75">{displayName}</span>
                      </div>
                    ) : isUploadedCrop ? (
                      /*
                        Preserves the owner's real uploaded photograph untouched (exact face,
                        suit, crossed-arms pose, lighting, and natural proportions).
                      */
                      <img
                        src={profile.portraitUrl}
                        alt={t.portraitAlt}
                        fetchPriority="high"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="pointer-events-none absolute max-w-none select-none"
                        style={{
                          width: '238%',
                          height: 'auto',
                          top: '-1%',
                          left: '-116%',
                        }}
                      />
                    ) : (
                      <img
                        src={profile.portraitUrl}
                        alt={t.portraitAlt}
                        fetchPriority="high"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    )}

                    {/* Pointer-reactive soft edge illumination (does not tint the face) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(280px circle at ${tilt.gx.toFixed(1)}% ${tilt.gy.toFixed(1)}%, rgba(85, 183, 255, 0.22), rgba(217, 226, 236, 0.06) 40%, transparent 72%)`,
                      }}
                    />

                    {/* Subtle animated specular light reflection sweep */}
                    <div
                      aria-hidden="true"
                      className="portrait-shimmer pointer-events-none absolute -inset-y-16 left-0 w-1/3"
                    />

                    {/* Subtle bottom rim shadow for smooth grounding without filtering face */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071426]/55 via-[#071426]/18 to-transparent"
                    />

                    {/* Crisp inner silver/blue specular border line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[26.5px] ring-1 ring-inset ring-[#D9E2EC]/25"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
