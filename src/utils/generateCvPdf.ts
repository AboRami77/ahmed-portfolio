import { InterestItem, Language, ProfileData, SkillCategory } from '../types/portfolio';
import { isSafeHttpUrl } from './storage';

const A4_WIDTH_PX = 794; // 210mm at 96 DPI
const A4_HEIGHT_PX = 1123; // 297mm at 96 DPI

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safePortraitSrc(url: string): string {
  const clean = url.trim();
  if (!clean) return '';
  if (clean.startsWith('/')) return `${window.location.origin}${clean}`;
  if (isSafeHttpUrl(clean)) return clean;
  return '';
}

function buildCvHtml(
  lang: Language,
  profile: ProfileData,
  skills: SkillCategory[],
  interests: InterestItem[]
): string {
  const isAr = lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const name = isAr ? profile.nameAr : profile.nameEn;
  const secondaryName = isAr ? profile.nameEn : profile.nameAr;
  const title = isAr ? profile.titleAr : profile.titleEn;
  const university = isAr ? profile.universityAr : profile.universityEn;
  const degree = isAr ? profile.degreeAr : profile.degreeEn;
  const level = isAr ? profile.academicLevelAr : profile.academicLevelEn;
  const status = isAr ? profile.studyStatusAr : profile.studyStatusEn;
  const englishProf = isAr ? profile.englishProficiencyAr : profile.englishProficiencyEn;
  const summary = isAr ? profile.cvSummaryAr : profile.cvSummaryEn;
  const portraitSrc = safePortraitSrc(profile.portraitUrl);
  const isUploadedCrop =
    profile.portraitCropMode === 'uploaded-cropped' &&
    profile.portraitUrl.includes('___________________________f61b720b');

  const location = isAr ? profile.locationAr : profile.locationEn;
  const careerObjective = isAr ? profile.careerObjectiveAr : profile.careerObjectiveEn;

  const labels = isAr
    ? {
        profile: 'نبذة تعريفية',
        objective: 'الهدف المهني',
        education: 'التعليم والمؤهلات',
        skills: 'المهارات',
        interests: 'ما أقدمه',
        languages: 'اللغات',
        contact: 'معلومات التواصل',
        university: 'الجامعة',
        level: 'المستوى الدراسي',
        status: 'الحالة الأكاديمية',
        english: 'اللغة الإنجليزية',
        location: 'الموقع',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف / واتساب',
      }
    : {
        profile: 'Profile Summary',
        objective: 'Career Objective',
        education: 'Education & Qualifications',
        skills: 'Skills',
        interests: 'What I Do',
        languages: 'Languages',
        contact: 'Contact Information',
        university: 'University',
        level: 'Academic Level',
        status: 'Status',
        english: 'English Proficiency',
        location: 'Location',
        email: 'Email',
        phone: 'Phone / WhatsApp',
      };

  const fontStack = isAr
    ? "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, Arial, sans-serif"
    : "'Plus Jakarta Sans', 'DM Sans', 'Segoe UI', Arial, sans-serif";

  const portraitHtml = portraitSrc
    ? isUploadedCrop
      ? `<div style="width:118px;height:148px;border-radius:14px;overflow:hidden;border:2px solid #55B7FF;background:#0B1E38;position:relative;flex-shrink:0;">
           <img src="${escapeHtml(portraitSrc)}" crossorigin="anonymous" alt="" style="position:absolute;max-width:none;width:238%;height:auto;top:-1%;left:-116%;display:block;" />
         </div>`
      : `<div style="width:118px;height:148px;border-radius:14px;overflow:hidden;border:2px solid #55B7FF;background:#0B1E38;flex-shrink:0;">
           <img src="${escapeHtml(portraitSrc)}" crossorigin="anonymous" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;" />
         </div>`
    : '';

  const skillsHtml = skills
    .map((cat) => {
      const catTitle = isAr ? cat.titleAr : cat.titleEn;
      const catDesc = isAr ? cat.descriptionAr : cat.descriptionEn;
      const entriesText =
        cat.entries.length > 0
          ? `<div style="margin-top:6px;font-size:10.5px;color:#168BFF;font-weight:600;line-height:1.45;">${cat.entries
              .map((e) => escapeHtml(e.level ? `${e.name} (${e.level})` : e.name))
              .join(' &middot; ')}</div>`
          : '';
      return `
        <div style="border:1px solid #D9E2EC;background:#F6F8FC;border-radius:10px;padding:11px 13px;box-sizing:border-box;">
          <div style="font-size:12px;font-weight:700;color:#071426;margin-bottom:4px;">${escapeHtml(catTitle)}</div>
          <div style="font-size:10.5px;color:#475569;line-height:1.5;">${escapeHtml(catDesc)}</div>
          ${entriesText}
        </div>
      `;
    })
    .join('');

  const interestsHtml = interests
    .map((item) => {
      const itemTitle = isAr ? item.titleAr : item.titleEn;
      const itemDesc = isAr ? item.descriptionAr : item.descriptionEn;
      return `
        <div style="border-inline-start:3px solid #168BFF;padding-inline-start:10px;margin-bottom:9px;">
          <div style="font-size:11.2px;font-weight:700;color:#071426;margin-bottom:2px;">${escapeHtml(itemTitle)}</div>
          <div style="font-size:10.2px;color:#475569;line-height:1.45;">${escapeHtml(itemDesc)}</div>
        </div>
      `;
    })
    .join('');

  const qualificationsHtml =
    profile.qualifications.length > 0
      ? `<div style="margin-top:9px;padding-top:9px;border-top:1px solid #EEF3F9;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:10.5px;color:#334155;">
          ${profile.qualifications
            .map((q) => `<span>&bull; ${escapeHtml(isAr ? q.titleAr : q.titleEn)}</span>`)
            .join('')}
        </div>`
      : '';

  const languagesHtml = profile.languages
    .map(
      (l) =>
        `<div style="font-size:10.6px;color:#FFFFFF;margin-top:3px;">${escapeHtml(
          isAr ? `${l.nameAr} — ${l.levelAr}` : `${l.nameEn} — ${l.levelEn}`
        )}</div>`
    )
    .join('');

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: ${A4_WIDTH_PX}px; height: ${A4_HEIGHT_PX}px; background: #FFFFFF; color: #071426; font-family: ${fontStack}; -webkit-font-smoothing: antialiased; }
  </style>
</head>
<body>
  <div id="cv-root" style="width:${A4_WIDTH_PX}px;min-height:${A4_HEIGHT_PX}px;background:#FFFFFF;display:flex;flex-direction:column;overflow:hidden;">
    <!-- Top Accent Bar -->
    <div style="height:6px;background:linear-gradient(90deg,#168BFF 0%,#55B7FF 60%,#168BFF 100%);width:100%;"></div>

    <!-- Header Band -->
    <div style="background:#071426;color:#FFFFFF;padding:34px 44px 30px;display:flex;align-items:center;justify-content:space-between;gap:28px;">
      <div style="flex:1;min-width:0;">
        <div style="font-size:11px;font-weight:600;color:#55B7FF;letter-spacing:${isAr ? '0' : '0.08em'};text-transform:${isAr ? 'none' : 'uppercase'};margin-bottom:8px;">
          ${escapeHtml(university)} &middot; ${escapeHtml(level)}
        </div>
        <h1 style="font-size:30px;font-weight:800;line-height:1.18;color:#FFFFFF;margin-bottom:4px;">
          ${escapeHtml(name)}
        </h1>
        <div style="font-size:13px;font-weight:500;color:#93A7BE;margin-bottom:10px;">
          ${escapeHtml(secondaryName)}
        </div>
        <div style="display:inline-block;padding:4px 12px;border-radius:6px;background:#102542;border:1px solid #168BFF;color:#FFFFFF;font-size:12px;font-weight:600;margin-bottom:14px;">
          ${escapeHtml(title)}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:14px 22px;font-size:11.5px;color:#D9E2EC;font-family:'JetBrains Mono',monospace;" dir="ltr">
          <span>${escapeHtml(profile.email)}</span>
          <span>${escapeHtml(profile.phoneDisplay)}</span>
        </div>
      </div>
      ${portraitHtml}
    </div>

    <!-- Body Content -->
    <div style="padding:28px 44px 26px;flex:1;display:flex;flex-direction:column;gap:22px;">
      <!-- Profile Summary -->
      <section>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;">
          <span style="width:18px;height:3px;background:#168BFF;border-radius:2px;display:inline-block;"></span>
          <h2 style="font-size:14px;font-weight:700;color:#071426;">${escapeHtml(labels.profile)}</h2>
        </div>
        <p style="font-size:11.8px;line-height:1.72;color:#334155;">${escapeHtml(summary)}</p>
      </section>

      <!-- Education -->
      <section>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;">
          <span style="width:18px;height:3px;background:#168BFF;border-radius:2px;display:inline-block;"></span>
          <h2 style="font-size:14px;font-weight:700;color:#071426;">${escapeHtml(labels.education)}</h2>
        </div>
        <div style="border:1px solid #D9E2EC;border-radius:12px;padding:15px 18px;background:#FFFFFF;">
          <div style="font-size:14px;font-weight:700;color:#071426;margin-bottom:10px;">
            ${escapeHtml(degree)}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;border-top:1px solid #EEF3F9;padding-top:10px;">
            <div>
              <div style="font-size:9.5px;color:#5A6C82;margin-bottom:2px;">${escapeHtml(labels.university)}</div>
              <div style="font-size:11px;font-weight:700;color:#071426;">${escapeHtml(university)}</div>
            </div>
            <div>
              <div style="font-size:9.5px;color:#5A6C82;margin-bottom:2px;">${escapeHtml(labels.level)}</div>
              <div style="font-size:11px;font-weight:700;color:#071426;">${escapeHtml(level)}</div>
            </div>
            <div>
              <div style="font-size:9.5px;color:#5A6C82;margin-bottom:2px;">${escapeHtml(labels.status)}</div>
              <div style="font-size:11px;font-weight:700;color:#168BFF;">${escapeHtml(status)}</div>
            </div>
            <div>
              <div style="font-size:9.5px;color:#5A6C82;margin-bottom:2px;">${escapeHtml(labels.english)}</div>
              <div style="font-size:11px;font-weight:700;color:#071426;">${escapeHtml(englishProf)}</div>
            </div>
          </div>
          ${qualificationsHtml}
        </div>
      </section>

      <!-- Core Skill Categories -->
      <section>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;">
          <span style="width:18px;height:3px;background:#168BFF;border-radius:2px;display:inline-block;"></span>
          <h2 style="font-size:14px;font-weight:700;color:#071426;">${escapeHtml(labels.skills)}</h2>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
          ${skillsHtml}
        </div>
      </section>

      <!-- Career Objective -->
      <section>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:7px;">
          <span style="width:18px;height:3px;background:#168BFF;border-radius:2px;display:inline-block;"></span>
          <h2 style="font-size:14px;font-weight:700;color:#071426;">${escapeHtml(labels.objective)}</h2>
        </div>
        <p style="font-size:10.8px;line-height:1.62;color:#334155;">${escapeHtml(careerObjective)}</p>
      </section>

      <!-- Bottom Grid: Interests + Contact & Languages -->
      <div style="display:grid;grid-template-columns:1.35fr 0.9fr;gap:24px;padding-top:2px;">
        <section>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;">
            <span style="width:18px;height:3px;background:#168BFF;border-radius:2px;display:inline-block;"></span>
            <h2 style="font-size:14px;font-weight:700;color:#071426;">${escapeHtml(labels.interests)}</h2>
          </div>
          ${interestsHtml}
        </section>

        <section>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;">
            <span style="width:18px;height:3px;background:#168BFF;border-radius:2px;display:inline-block;"></span>
            <h2 style="font-size:14px;font-weight:700;color:#071426;">${escapeHtml(labels.contact)}</h2>
          </div>
          <div style="border:1px solid #D9E2EC;border-radius:12px;background:#071426;color:#FFFFFF;padding:13px 15px;display:flex;flex-direction:column;gap:9px;">
            <div>
              <div style="font-size:9px;color:#55B7FF;margin-bottom:2px;">${escapeHtml(labels.email)}</div>
              <div style="font-size:10.4px;color:#FFFFFF;font-family:'JetBrains Mono',monospace;word-break:break-all;" dir="ltr">${escapeHtml(profile.email)}</div>
            </div>
            <div style="border-top:1px solid #1E3A5F;padding-top:8px;">
              <div style="font-size:9px;color:#55B7FF;margin-bottom:2px;">${escapeHtml(labels.phone)}</div>
              <div style="font-size:10.8px;color:#FFFFFF;font-family:'JetBrains Mono',monospace;" dir="ltr">${escapeHtml(profile.phoneDisplay)}</div>
            </div>
            <div style="border-top:1px solid #1E3A5F;padding-top:8px;">
              <div style="font-size:9px;color:#55B7FF;margin-bottom:2px;">${escapeHtml(labels.location)}</div>
              <div style="font-size:10.6px;color:#FFFFFF;">${escapeHtml(location)}</div>
            </div>
            <div style="border-top:1px solid #1E3A5F;padding-top:8px;">
              <div style="font-size:9px;color:#55B7FF;margin-bottom:1px;">${escapeHtml(labels.languages)}</div>
              ${languagesHtml}
            </div>
          </div>
        </section>
      </div>
    </div>

    <!-- Footer Line -->
    <div style="border-top:1px solid #D9E2EC;padding:12px 44px;display:flex;justify-content:space-between;align-items:center;font-size:9.5px;color:#5A6C82;background:#F6F8FC;">
      <span>${escapeHtml(profile.nameEn)} &middot; ${escapeHtml(profile.titleEn)}</span>
      <span>${escapeHtml(profile.universityEn)}</span>
    </div>
  </div>
</body>
</html>`;
}

async function waitForIframeReady(iframe: HTMLIFrameElement): Promise<Document> {
  await new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, 2500);
    iframe.addEventListener(
      'load',
      () => {
        window.clearTimeout(timer);
        resolve();
      },
      { once: true }
    );
  });

  const doc = iframe.contentDocument;
  if (!doc) {
    throw new Error('Could not initialize PDF document renderer.');
  }

  // Wait for webfonts (capped at 2.5s so slow networks never stall download)
  if (doc.fonts && typeof doc.fonts.ready?.then === 'function') {
    await Promise.race([
      doc.fonts.ready.catch(() => undefined),
      new Promise<void>((r) => window.setTimeout(r, 2500)),
    ]);
  }

  // Wait for any images inside the CV document
  const imgs = Array.from(doc.querySelectorAll('img'));
  await Promise.all(
    imgs.map(
      (img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              const t = window.setTimeout(resolve, 2500);
              img.addEventListener(
                'load',
                () => {
                  window.clearTimeout(t);
                  resolve();
                },
                { once: true }
              );
              img.addEventListener(
                'error',
                () => {
                  window.clearTimeout(t);
                  resolve();
                },
                { once: true }
              );
            })
    )
  );

  // One frame settle for crisp font shaping & layout
  await new Promise<void>((resolve) => window.setTimeout(resolve, 120));
  return doc;
}

export async function downloadBrandedCvPdf(params: {
  language: Language;
  profile: ProfileData;
  skills: SkillCategory[];
  interests: InterestItem[];
}): Promise<void> {
  const { language, profile, skills, interests } = params;
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.setAttribute('sandbox', 'allow-same-origin');
  iframe.style.position = 'fixed';
  iframe.style.left = '-99999px';
  iframe.style.top = '0';
  iframe.style.width = `${A4_WIDTH_PX}px`;
  iframe.style.height = `${A4_HEIGHT_PX}px`;
  iframe.style.border = '0';
  iframe.style.pointerEvents = 'none';
  iframe.style.opacity = '0';
  iframe.srcdoc = buildCvHtml(language, profile, skills, interests);

  document.body.appendChild(iframe);
  try {
    const doc = await waitForIframeReady(iframe);
    const rootEl = doc.getElementById('cv-root') ?? doc.body;

    const canvas = await html2canvas(rootEl, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#FFFFFF',
      width: A4_WIDTH_PX,
      windowWidth: A4_WIDTH_PX,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth(); // 210mm
    const pageHeight = pdf.internal.pageSize.getHeight(); // 297mm
    const imgHeightMm = (canvas.height * pageWidth) / canvas.width;

    if (imgHeightMm <= pageHeight + 2) {
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, Math.min(imgHeightMm, pageHeight), undefined, 'FAST');
    } else {
      let remainingHeight = imgHeightMm;
      let offsetMm = 0;
      pdf.addImage(imgData, 'PNG', 0, offsetMm, pageWidth, imgHeightMm, undefined, 'FAST');
      remainingHeight -= pageHeight;
      while (remainingHeight > 2) {
        offsetMm -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, offsetMm, pageWidth, imgHeightMm, undefined, 'FAST');
        remainingHeight -= pageHeight;
      }
    }

    const fileName =
      language === 'ar'
        ? 'Ahmed-Mubarak-AL-hazily-CV-AR.pdf'
        : 'Ahmed-Mubarak-AL-hazily-CV-EN.pdf';

    pdf.save(fileName);
  } finally {
    iframe.remove();
  }
}
