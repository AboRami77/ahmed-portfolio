import { Language } from '../types/portfolio';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      brand: string;
      home: string;
      about: string;
      education: string;
      skills: string;
      interests: string;
      projects: string;
      certificates: string;
      journey: string;
      cv: string;
      contact: string;
      menuOpen: string;
      menuClose: string;
      switchThemeDark: string;
      switchThemeLight: string;
    };
    hero: {
      exploreWork: string;
      contactMe: string;
      portraitAlt: string;
    };
    about: {
      label: string;
      title: string;
      universityLabel: string;
      levelLabel: string;
      locationLabel: string;
      languagesLabel: string;
      statusLabel: string;
    };
    education: {
      label: string;
      title: string;
      subtitle: string;
      university: string;
      level: string;
      status: string;
      qualificationsHeading: string;
    };
    skills: {
      label: string;
      title: string;
      subtitle: string;
    };
    interests: {
      label: string;
      title: string;
      subtitle: string;
    };
    projects: {
      label: string;
      title: string;
      subtitle: string;
      filterAll: string;
      searchPlaceholder: string;
      searchLabel: string;
      clearSearch: string;
      filterByTech: string;
      clearFilters: string;
      noMatchesTitle: string;
      noMatchesSubtitle: string;
      showingResults: string;
      emptyTitle: string;
      viewDetails: string;
      technologies: string;
      category: string;
      status: string;
      githubLink: string;
      liveDemoLink: string;
      close: string;
      noImage: string;
    };
    certificates: {
      label: string;
      title: string;
      subtitle: string;
      emptyTitle: string;
      issuer: string;
      issueDate: string;
      verify: string;
      viewFile: string;
      downloadPdf: string;
      close: string;
    };
    journey: {
      label: string;
      title: string;
      subtitle: string;
      currentLabel: string;
      coursesHeading: string;
      careerObjectiveHeading: string;
    };
    cv: {
      label: string;
      title: string;
      subtitle: string;
      summaryHeading: string;
      educationHeading: string;
      qualificationsHeading: string;
      languagesHeading: string;
      skillsHeading: string;
      interestsHeading: string;
      objectiveHeading: string;
      contactHeading: string;
      englishLabel: string;
      downloadBtn: string;
      downloadAltBtn: string;
      generatingBtn: string;
      notAvailable: string;
    };
    contact: {
      label: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      emailAction: string;
      whatsappLabel: string;
      whatsappAction: string;
      formTitle: string;
      formNotice: string;
      nameLabel: string;
      namePlaceholder: string;
      senderEmailLabel: string;
      senderEmailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      prepareEmailBtn: string;
      whatsappDirectBtn: string;
    };
    footer: {
      quickLinks: string;
      contactHeading: string;
      socialHeading: string;
      copyright: string;
    };
    backToTop: string;
  }
> = {
  en: {
    nav: {
      brand: 'AL-hazily',
      home: 'Home',
      about: 'About',
      education: 'Education',
      skills: 'Skills',
      interests: 'What I Do',
      projects: 'Projects',
      certificates: 'Certificates',
      journey: 'Journey',
      cv: 'CV',
      contact: 'Contact',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      switchThemeDark: 'Switch to dark mode',
      switchThemeLight: 'Switch to light mode',
    },
    hero: {
      exploreWork: 'Explore My Skills',
      contactMe: 'Contact Me',
      portraitAlt: 'Portrait of Ahmed Mubarak AL-hazily, Information Technology Student',
    },
    about: {
      label: '01',
      title: 'About Me',
      universityLabel: 'University',
      levelLabel: 'Academic Level',
      locationLabel: 'Location',
      languagesLabel: 'Languages',
      statusLabel: 'Field',
    },
    education: {
      label: '02',
      title: 'Education',
      subtitle: 'Academic background, degree program, and additional qualifications.',
      university: 'University',
      level: 'Academic Level',
      status: 'Status',
      qualificationsHeading: 'Additional Qualifications',
    },
    skills: {
      label: '03',
      title: 'Skills',
      subtitle: 'Core programming languages, web technologies, tools, and foundational concepts.',
    },
    interests: {
      label: '04',
      title: 'What I Do',
      subtitle: 'Core areas of practice and professional technical focus.',
    },
    projects: {
      label: '05',
      title: 'Projects',
      subtitle: 'Selected web development projects and programming exercises.',
      filterAll: 'All',
      searchPlaceholder: 'Search by name, description, or technology...',
      searchLabel: 'Search projects',
      clearSearch: 'Clear search',
      filterByTech: 'Filter by technology',
      clearFilters: 'Clear filters',
      noMatchesTitle: 'No matching projects found.',
      noMatchesSubtitle: 'Try a different keyword or remove one of the selected filters.',
      showingResults: 'Showing {count} of {total}',
      emptyTitle: 'Projects will be showcased here soon.',
      viewDetails: 'View Details',
      technologies: 'Technologies',
      category: 'Category',
      status: 'Status',
      githubLink: 'GitHub Repository',
      liveDemoLink: 'Live Demo',
      close: 'Close',
      noImage: 'Preview unavailable',
    },
    certificates: {
      label: '05',
      title: 'Certificates',
      subtitle: 'Verified certificates and completed training courses.',
      emptyTitle: 'Certificates and training courses will be showcased here soon.',
      issuer: 'Issuing Organization',
      issueDate: 'Issue Date',
      verify: 'Verify Credential',
      viewFile: 'View File',
      downloadPdf: 'Download PDF',
      close: 'Close',
    },
    journey: {
      label: '06',
      title: 'Learning Journey',
      subtitle: 'Academic progress, courses, self-learning resources, and career goal.',
      currentLabel: 'Current',
      coursesHeading: 'Courses & Learning',
      careerObjectiveHeading: 'Career Objective',
    },
    cv: {
      label: '07',
      title: 'CV / Resume',
      subtitle: 'Academic profile, qualifications, skills, career objective, and contact details.',
      summaryHeading: 'Profile Summary',
      educationHeading: 'Education',
      qualificationsHeading: 'Additional Qualifications',
      languagesHeading: 'Languages',
      skillsHeading: 'Skills',
      interestsHeading: 'What I Do',
      objectiveHeading: 'Career Objective',
      contactHeading: 'Contact Information',
      englishLabel: 'English Proficiency',
      downloadBtn: 'Download CV (PDF)',
      downloadAltBtn: 'Arabic PDF',
      generatingBtn: 'Generating PDF...',
      notAvailable: 'CV is not currently available for download.',
    },
    contact: {
      label: '08',
      title: 'Contact',
      subtitle: 'Get in touch via email or WhatsApp for inquiries or collaboration.',
      emailLabel: 'Email Address',
      emailAction: 'Send Email',
      whatsappLabel: 'WhatsApp',
      whatsappAction: 'Open WhatsApp',
      formTitle: 'Send a Message',
      formNotice:
        'Compose your message below to open it directly in your email app addressed to abaghwytt@gmail.com, or message me on WhatsApp.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Full name',
      senderEmailLabel: 'Your Email',
      senderEmailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'What is this regarding?',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      prepareEmailBtn: 'Open in Email App',
      whatsappDirectBtn: 'Message on WhatsApp',
    },
    footer: {
      quickLinks: 'Quick Links',
      contactHeading: 'Direct Contact',
      socialHeading: 'Social Links',
      copyright: 'Copyright © 2026 Ahmed Mubarak AL-hazily. All rights reserved.',
    },
    backToTop: 'Back to top',
  },
  ar: {
    nav: {
      brand: 'أحمد الهزيلي',
      home: 'الرئيسية',
      about: 'نبذة عني',
      education: 'التعليم',
      skills: 'المهارات',
      interests: 'ما أقدمه',
      projects: 'المشاريع',
      certificates: 'الشهادات',
      journey: 'المسيرة',
      cv: 'السيرة الذاتية',
      contact: 'التواصل',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      switchThemeDark: 'التبديل إلى الوضع الداكن',
      switchThemeLight: 'التبديل إلى الوضع الفاتح',
    },
    hero: {
      exploreWork: 'استعراض مهاراتي',
      contactMe: 'تواصل معي',
      portraitAlt: 'صورة شخصية لأحمد مبارك الهزيلي، طالب تقنية معلومات',
    },
    about: {
      label: '01',
      title: 'نبذة عني',
      universityLabel: 'الجامعة',
      levelLabel: 'المستوى الدراسي',
      locationLabel: 'الموقع',
      languagesLabel: 'اللغات',
      statusLabel: 'التخصص',
    },
    education: {
      label: '02',
      title: 'التعليم',
      subtitle: 'المسار الأكاديمي والبرنامج الدراسي والمؤهلات الإضافية.',
      university: 'الجامعة',
      level: 'المستوى الأكاديمي',
      status: 'الحالة',
      qualificationsHeading: 'مؤهلات إضافية',
    },
    skills: {
      label: '03',
      title: 'المهارات',
      subtitle: 'لغات البرمجة وتقنيات الويب والأدوات والمفاهيم الأساسية.',
    },
    interests: {
      label: '04',
      title: 'ما أقدمه',
      subtitle: 'مجالات العمل العملي والتركيز التقني.',
    },
    projects: {
      label: '05',
      title: 'المشاريع',
      subtitle: 'مختارات من مشاريع الويب والتطبيقات والتمارين البرمجية.',
      filterAll: 'الكل',
      searchPlaceholder: 'ابحث بالاسم أو الوصف أو التقنية...',
      searchLabel: 'البحث في المشاريع',
      clearSearch: 'مسح البحث',
      filterByTech: 'التصفية حسب التقنية',
      clearFilters: 'إعادة ضبط الفلاتر',
      noMatchesTitle: 'لا توجد مشاريع مطابقة لخيارات البحث.',
      noMatchesSubtitle: 'جرّب كلمة أخرى أو أزل أحد الفلاتر المحددة.',
      showingResults: 'عرض {count} من {total}',
      emptyTitle: 'سيتم عرض المشاريع هنا قريباً.',
      viewDetails: 'عرض التفاصيل',
      technologies: 'التقنيات المستخدمة',
      category: 'التصنيف',
      status: 'الحالة',
      githubLink: 'رابط GitHub',
      liveDemoLink: 'المعاينة المباشرة',
      close: 'إغلاق',
      noImage: 'لا توجد معاينة',
    },
    certificates: {
      label: '05',
      title: 'الشهادات',
      subtitle: 'الشهادات والدورات التدريبية المعتمدة.',
      emptyTitle: 'ستُعرض الشهادات والدورات التدريبية هنا قريباً.',
      issuer: 'الجهة المانحة',
      issueDate: 'تاريخ الإصدار',
      verify: 'التحقق من الشهادة',
      viewFile: 'عرض الملف',
      downloadPdf: 'تحميل PDF',
      close: 'إغلاق',
    },
    journey: {
      label: '06',
      title: 'مسيرة التعلم',
      subtitle: 'التقدم الأكاديمي والدورات ومصادر التعلم والهدف المهني.',
      currentLabel: 'حالياً',
      coursesHeading: 'الدورات والتعلم الذاتي',
      careerObjectiveHeading: 'الهدف المهني',
    },
    cv: {
      label: '07',
      title: 'السيرة الذاتية',
      subtitle: 'الملف الأكاديمي والمؤهلات والمهارات والهدف المهني ومعلومات التواصل.',
      summaryHeading: 'نبذة مختصرة',
      educationHeading: 'التعليم',
      qualificationsHeading: 'مؤهلات إضافية',
      languagesHeading: 'اللغات',
      skillsHeading: 'المهارات',
      interestsHeading: 'ما أقدمه',
      objectiveHeading: 'الهدف المهني',
      contactHeading: 'معلومات التواصل',
      englishLabel: 'مستوى اللغة الإنجليزية',
      downloadBtn: 'تحميل السيرة الذاتية (PDF)',
      downloadAltBtn: 'النسخة الإنجليزية PDF',
      generatingBtn: 'جاري تجهيز الملف...',
      notAvailable: 'السيرة الذاتية غير متاحة للتحميل حالياً.',
    },
    contact: {
      label: '08',
      title: 'التواصل',
      subtitle: 'يسعدني تواصلك عبر البريد الإلكتروني أو واتساب للاستفسارات أو فرص التعاون.',
      emailLabel: 'البريد الإلكتروني',
      emailAction: 'إرسال بريد',
      whatsappLabel: 'واتساب',
      whatsappAction: 'فتح واتساب',
      formTitle: 'أرسل رسالة',
      formNotice:
        'اكتب رسالتك أدناه لفتحها مباشرة في تطبيق البريد الإلكتروني موجّهة إلى abaghwytt@gmail.com، أو تواصل معي عبر واتساب.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'اكتب اسمك',
      senderEmailLabel: 'البريد الإلكتروني',
      senderEmailPlaceholder: 'you@example.com',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'عنوان الرسالة',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا...',
      prepareEmailBtn: 'فتح في تطبيق البريد',
      whatsappDirectBtn: 'المراسلة عبر واتساب',
    },
    footer: {
      quickLinks: 'روابط سريعة',
      contactHeading: 'التواصل المباشر',
      socialHeading: 'حسابات التواصل',
      copyright: 'جميع الحقوق محفوظة © 2026 أحمد مبارك الهزيلي.',
    },
    backToTop: 'العودة إلى الأعلى',
  },
};
