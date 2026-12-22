import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    nameEn: 'Ahmed Mubarak AL-hazily',
    nameAr: 'أحمد مبارك الهزيلي',
    titleEn: 'Information Technology Student',
    titleAr: 'طالب تقنية معلومات',
    universityEn: 'Al-Ahgaff University',
    universityAr: 'جامعة الأحقاف',
    academicLevelEn: 'Third Year Student',
    academicLevelAr: 'طالب في السنة الثالثة',
    degreeEn: "Bachelor's Degree in Information Technology",
    degreeAr: 'بكالوريوس في تقنية المعلومات',
    studyStatusEn: 'Currently Studying',
    studyStatusAr: 'أدرس حالياً',
    locationEn: 'Hadramout, Yemen',
    locationAr: 'حضرموت، اليمن',
    englishProficiencyEn: 'Intermediate',
    englishProficiencyAr: 'متوسط',
    qualifications: [
      {
        id: 'qual-office-automation',
        titleEn: 'Diploma in Office Automation',
        titleAr: 'دبلوم في أتمتة المكاتب',
      },
      {
        id: 'qual-english-intermediate',
        titleEn: 'Intermediate Diploma in English Language',
        titleAr: 'دبلوم متوسط في اللغة الإنجليزية',
      },
    ],
    languages: [
      {
        id: 'lang-ar',
        nameEn: 'Arabic',
        nameAr: 'العربية',
        levelEn: 'Native',
        levelAr: 'اللغة الأم',
      },
      {
        id: 'lang-en',
        nameEn: 'English',
        nameAr: 'الإنجليزية',
        levelEn: 'Intermediate',
        levelAr: 'متوسط',
      },
    ],
    learningResourcesDescriptionEn:
      'I continuously improve my programming knowledge through online learning, practical exercises, and educational resources.',
    learningResourcesDescriptionAr:
      'أواصل تطوير معرفتي البرمجية باستمرار من خلال التعلم عبر الإنترنت، والتمارين العملية، والمصادر التعليمية.',
    learningResources: [
      {
        id: 'res-elzero',
        name: 'Osama Elzero',
        nameAr: 'أسامة الزيرو',
      },
      {
        id: 'res-abuhadhoud',
        name: 'Mohammed Abu Hadhoud',
        nameAr: 'محمد أبو هدهود',
      },
      {
        id: 'res-gamal',
        name: 'Abdelrahman Gamal',
        nameAr: 'عبدالرحمن جمال',
      },
      {
        id: 'res-desouki',
        name: 'Mohamed El-Desouki',
        nameAr: 'محمد الدسوقي',
      },
      {
        id: 'res-w3schools',
        name: 'W3Schools',
        nameAr: 'W3Schools',
        url: 'https://www.w3schools.com/',
        descriptionEn: 'Online learning resources for programming, web technologies, and databases.',
        descriptionAr: 'مصادر تعلم عبر الإنترنت للبرمجة وتقنيات الويب وقواعد البيانات.',
      },
      {
        id: 'res-freecodecamp',
        name: 'freeCodeCamp',
        nameAr: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org/',
        descriptionEn: 'Interactive programming lessons and practical coding exercises.',
        descriptionAr: 'دروس برمجية تفاعلية وتمارين عملية في البرمجة.',
      },
    ],
    careerObjectiveEn:
      'My goal is to grow into a professional software and web developer capable of building impactful digital solutions. I aim to continue improving my programming skills, work on larger real-world projects, collaborate with development teams, and explore emerging technologies including automation and artificial intelligence.',
    careerObjectiveAr:
      'هدفي هو التطور لأصبح مطور برمجيات وويب محترفاً قادراً على بناء حلول رقمية مؤثرة. أسعى إلى مواصلة تحسين مهاراتي البرمجية، والعمل على مشاريع واقعية أكبر، والتعاون مع فرق التطوير، واستكشاف التقنيات الناشئة بما في ذلك الأتمتة والذكاء الاصطناعي.',
    email: 'abaghwytt@gmail.com',
    phoneDisplay: '+967 736153229',
    whatsappUrl: 'https://wa.me/967736153229',
    taglineEn: "Learning today, developing my skills, and building tomorrow's technology.",
    taglineAr: 'أتعلم اليوم، وأطوّر مهاراتي، وأبني حلول الغد التقنية.',
    aboutEn: [
      'I am an Information Technology student passionate about software development, programming, web technologies, and modern digital solutions.',
      'I enjoy building practical projects, exploring new technologies, solving programming problems, and continuously developing my technical skills.',
      'My interests include C++, Java, JavaScript, web development, Object-Oriented Programming, Data Structures, and automation technologies.',
    ],
    aboutAr: [
      'أنا طالب تقنية معلومات شغوف بتطوير البرمجيات، والبرمجة، وتقنيات الويب، والحلول الرقمية الحديثة.',
      'أستمتع ببناء المشاريع العملية، واستكشاف التقنيات الجديدة، وحل المشكلات البرمجية، وتطوير مهاراتي التقنية باستمرار.',
      'تشمل اهتماماتي لغات C++ وJava وJavaScript، وتطوير الويب، والبرمجة كائنية التوجه، وهياكل البيانات، وتقنيات الأتمتة.',
    ],
    cvSummaryEn:
      'Third-year Information Technology student at Al-Ahgaff University in Hadramout, Yemen, passionate about software development, programming, web technologies, and modern digital solutions.',
    cvSummaryAr:
      'طالب في السنة الثالثة تخصص تقنية المعلومات بجامعة الأحقاف في حضرموت، اليمن، شغوف بتطوير البرمجيات، والبرمجة، وتقنيات الويب، والحلول الرقمية الحديثة.',
    portraitUrl: '/assets/aistudio/___________________________f61b720b.png',
    portraitCropMode: 'uploaded-cropped',
    cvPdfDataUrl: null,
    cvPdfFileName: null,
  },
  skills: [
    {
      id: 'programming',
      titleEn: 'Programming',
      titleAr: 'البرمجة',
      descriptionEn:
        'Languages used for problem solving, software development fundamentals, and object-oriented programming.',
      descriptionAr:
        'لغات البرمجة المستخدمة في حل المشكلات وأساسيات تطوير البرمجيات والبرمجة كائنية التوجه.',
      entries: [
        { id: 'skill-cpp', name: 'C++' },
        { id: 'skill-java', name: 'Java' },
        { id: 'skill-js-prog', name: 'JavaScript' },
        { id: 'skill-python', name: 'Python Programming' },
      ],
    },
    {
      id: 'web',
      titleEn: 'Web Development',
      titleAr: 'تطوير الويب',
      descriptionEn:
        'Core web technologies for structuring, styling, and adding interactivity to responsive websites.',
      descriptionAr:
        'تقنيات الويب الأساسية لبناء وتنسيق وإضافة التفاعلية إلى المواقع المتجاوبة.',
      entries: [
        { id: 'skill-html', name: 'HTML' },
        { id: 'skill-css', name: 'CSS' },
        { id: 'skill-js-web', name: 'JavaScript' },
      ],
    },
    {
      id: 'tools',
      titleEn: 'Tools',
      titleAr: 'الأدوات',
      descriptionEn:
        'Development environment, version control basics, and beginner workflow automation tools.',
      descriptionAr:
        'بيئة التطوير، وأساسيات إدارة الإصدارات، وأدوات أتمتة سير العمل للمبتدئين.',
      entries: [
        { id: 'skill-vscode', name: 'Visual Studio Code' },
        { id: 'skill-git', name: 'Git (Basic)' },
        { id: 'skill-n8n', name: 'n8n (Beginner)' },
      ],
    },
    {
      id: 'concepts',
      titleEn: 'Core Concepts',
      titleAr: 'المفاهيم الأساسية',
      descriptionEn:
        'Foundational computer science and software engineering concepts applied in study and exercises.',
      descriptionAr:
        'المفاهيم الأساسية في علوم الحاسوب وهندسة البرمجيات المطبقة في الدراسة والتمارين.',
      entries: [
        { id: 'skill-oop', name: 'Object-Oriented Programming' },
        { id: 'skill-ds', name: 'Data Structures' },
        { id: 'skill-sdf', name: 'Software Development Fundamentals' },
        { id: 'skill-ps', name: 'Problem Solving' },
        { id: 'skill-db-fundamentals', name: 'Database Fundamentals' },
        { id: 'skill-net-fundamentals', name: 'Networking Fundamentals' },
      ],
    },
  ],
  interests: [
    {
      id: 'interest-web-dev',
      icon: 'web-mobile',
      titleEn: 'Web Application Development',
      titleAr: 'تطوير وبناء تطبيقات الويب',
      descriptionEn: 'Building responsive websites using modern web technologies.',
      descriptionAr: 'بناء مواقع ويب متجاوبة باستخدام تقنيات الويب الحديثة.',
    },
    {
      id: 'interest-frontend',
      icon: 'frontend',
      titleEn: 'Front-End Development',
      titleAr: 'تطوير الواجهات الأمامية',
      descriptionEn: 'Designing interactive and user-friendly interfaces.',
      descriptionAr: 'تصميم واجهات تفاعلية وسهلة الاستخدام.',
    },
    {
      id: 'interest-programming',
      icon: 'programming',
      titleEn: 'Programming',
      titleAr: 'البرمجة',
      descriptionEn:
        'Developing applications and solving programming problems using C++ and Java.',
      descriptionAr: 'تطوير التطبيقات وحل المشكلات البرمجية باستخدام C++ وJava.',
    },
    {
      id: 'interest-automation',
      icon: 'automation',
      titleEn: 'Automation',
      titleAr: 'الأتمتة',
      descriptionEn: 'Exploring automation technologies such as n8n.',
      descriptionAr: 'استكشاف تقنيات الأتمتة مثل n8n.',
    },
  ],
  projects: [
    {
      id: 'project-car-showroom',
      nameEn: 'Car Showroom Website',
      nameAr: 'موقع معرض سيارات',
      category: 'Web Development',
      status: 'completed',
      publishState: 'published',
      shortDescriptionEn:
        'A responsive website for displaying cars, specifications, and vehicle information.',
      shortDescriptionAr:
        'موقع ويب متجاوب لعرض السيارات ومواصفاتها ومعلومات المركبات.',
      fullDescriptionEn:
        'A responsive website for displaying cars, specifications, and vehicle information.',
      fullDescriptionAr:
        'موقع ويب متجاوب لعرض السيارات ومواصفاتها ومعلومات المركبات.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      imageUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'project-mobile-store',
      nameEn: 'Mobile Store Website',
      nameAr: 'موقع متجر هواتف',
      category: 'Web Development',
      status: 'completed',
      publishState: 'published',
      shortDescriptionEn:
        'A website for presenting smartphones, specifications, and product information in an organized catalog.',
      shortDescriptionAr:
        'موقع ويب لعرض الهواتف الذكية ومواصفاتها ومعلومات المنتجات في دليل منظم.',
      fullDescriptionEn:
        'A website for presenting smartphones, specifications, and product information in an organized catalog.',
      fullDescriptionAr:
        'موقع ويب لعرض الهواتف الذكية ومواصفاتها ومعلومات المنتجات في دليل منظم.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      imageUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'project-cpp-apps',
      nameEn: 'C++ Programming Apps',
      nameAr: 'تطبيقات برمجة بلغة C++',
      category: 'Programming',
      status: 'completed',
      publishState: 'published',
      shortDescriptionEn:
        'A collection of programming applications and exercises focused on programming fundamentals, algorithms, problem solving, and data structures.',
      shortDescriptionAr:
        'مجموعة من التطبيقات والتمارين البرمجية التي تركز على أساسيات البرمجة والخوارزميات وحل المشكلات وهياكل البيانات.',
      fullDescriptionEn:
        'A collection of programming applications and exercises focused on programming fundamentals, algorithms, problem solving, and data structures.',
      fullDescriptionAr:
        'مجموعة من التطبيقات والتمارين البرمجية التي تركز على أساسيات البرمجة والخوارزميات وحل المشكلات وهياكل البيانات.',
      technologies: ['C++'],
      imageUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'project-java-oop',
      nameEn: 'Java OOP Practice',
      nameAr: 'تمارين البرمجة كائنية التوجه بلغة Java',
      category: 'Programming',
      status: 'completed',
      publishState: 'published',
      shortDescriptionEn:
        'Java programming exercises focused on Object-Oriented Programming, classes, objects, encapsulation, and software development fundamentals.',
      shortDescriptionAr:
        'تمارين برمجية بلغة Java تركز على البرمجة كائنية التوجه والفئات والكائنات والتغليف وأساسيات تطوير البرمجيات.',
      fullDescriptionEn:
        'Java programming exercises focused on Object-Oriented Programming, classes, objects, encapsulation, and software development fundamentals.',
      fullDescriptionAr:
        'تمارين برمجية بلغة Java تركز على البرمجة كائنية التوجه والفئات والكائنات والتغليف وأساسيات تطوير البرمجيات.',
      technologies: ['Java'],
      imageUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
  ],
  certificates: [],
  journey: [
    {
      id: 'journey-university',
      dateLabel: '',
      titleEn: "Bachelor's Degree in Information Technology — Al-Ahgaff University",
      titleAr: 'بكالوريوس في تقنية المعلومات — جامعة الأحقاف',
      descriptionEn:
        'Undergraduate studies in Information Technology with a core focus on computing fundamentals and software engineering.',
      descriptionAr:
        'دراسة جامعية في تخصص تقنية المعلومات مع التركيز على أسس الحوسبة وهندسة البرمجيات.',
      isCurrent: true,
    },
    {
      id: 'journey-year3',
      dateLabel: '',
      titleEn: 'Third Year Student',
      titleAr: 'طالب في السنة الثالثة',
      descriptionEn:
        'Advancing academic coursework and strengthening practical capabilities toward professional software development.',
      descriptionAr:
        'التقدم في المسار الدراسي وتطوير الكفاءات العملية نحو احتراف تطوير البرمجيات.',
      isCurrent: true,
    },
  ],
  socialLinks: [],
};
