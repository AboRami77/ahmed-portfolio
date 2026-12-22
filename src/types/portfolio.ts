export type Language = 'en' | 'ar';
export type Theme = 'dark' | 'light';

export interface QualificationItem {
  id: string;
  titleEn: string;
  titleAr: string;
}

export interface SpokenLanguageItem {
  id: string;
  nameEn: string;
  nameAr: string;
  levelEn: string;
  levelAr: string;
}

export interface LearningResourceItem {
  id: string;
  name: string;
  nameAr: string;
  url?: string;
  descriptionEn?: string;
  descriptionAr?: string;
}

export interface ProfileData {
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  universityEn: string;
  universityAr: string;
  academicLevelEn: string;
  academicLevelAr: string;
  degreeEn: string;
  degreeAr: string;
  studyStatusEn: string;
  studyStatusAr: string;
  locationEn: string;
  locationAr: string;
  englishProficiencyEn: string;
  englishProficiencyAr: string;
  qualifications: QualificationItem[];
  languages: SpokenLanguageItem[];
  learningResourcesDescriptionEn: string;
  learningResourcesDescriptionAr: string;
  learningResources: LearningResourceItem[];
  careerObjectiveEn: string;
  careerObjectiveAr: string;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  taglineEn: string;
  taglineAr: string;
  aboutEn: string[];
  aboutAr: string[];
  cvSummaryEn: string;
  cvSummaryAr: string;
  portraitUrl: string;
  portraitCropMode: 'uploaded-cropped' | 'standard';
  cvPdfDataUrl: string | null;
  cvPdfFileName: string | null;
}

export interface SkillEntry {
  id: string;
  name: string;
  level?: string;
}

export type SkillCategoryId =
  | 'programming'
  | 'web'
  | 'tools'
  | 'concepts'
  | 'mobile'
  | 'database'
  | 'networking'
  | 'ai';

export interface SkillCategory {
  id: SkillCategoryId;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  entries: SkillEntry[];
}

export interface InterestItem {
  id: string;
  icon: 'web-mobile' | 'frontend' | 'programming' | 'automation' | 'ai' | 'database' | 'network';
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export type ProjectStatus = 'completed' | 'in_progress';
export type ProjectPublishState = 'published' | 'draft';

export interface ProjectItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: string;
  status: ProjectStatus;
  publishState: ProjectPublishState;
  shortDescriptionEn: string;
  shortDescriptionAr: string;
  fullDescriptionEn: string;
  fullDescriptionAr: string;
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export type CertificatePublishState = 'published' | 'draft';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  description: string;
  publishState: CertificatePublishState;
  fileUrl: string;
  fileType: 'image' | 'pdf' | 'none';
  fileName: string;
  verificationUrl: string;
  sortOrder?: number;
}

export interface JourneyMilestone {
  id: string;
  dateLabel: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  isCurrent?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface PortfolioData {
  profile: ProfileData;
  skills: SkillCategory[];
  interests: InterestItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  journey: JourneyMilestone[];
  socialLinks: SocialLink[];
}
