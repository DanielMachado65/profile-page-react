export const portfolioLocales = {
  pt: {
    label: "Português",
    tag: "pt-BR",
    resumeDocxFile: "Curriculo-Daniel-Machado-Pintos-PT-BR.docx",
    coverLetterPdfFile: "Carta-de-Apresentacao-Daniel-Machado-Pintos-PT-BR.pdf",
    coverLetterDocxFile: "Carta-de-Apresentacao-Daniel-Machado-Pintos-PT-BR.docx",
  },
  en: {
    label: "English",
    tag: "en-US",
    resumeDocxFile: "Daniel-Machado-Pintos-Resume-EN.docx",
    coverLetterPdfFile: "Daniel-Machado-Pintos-Cover-Letter-EN.pdf",
    coverLetterDocxFile: "Daniel-Machado-Pintos-Cover-Letter-EN.docx",
  },
} as const;

export type PortfolioLanguage = keyof typeof portfolioLocales;
export type LocalizedText = string | Record<PortfolioLanguage, string>;

export function localize(text: LocalizedText, language: PortfolioLanguage) {
  return typeof text === "string" ? text : text[language];
}

type SectionCopy = { title: string; subtitle: string };

export type PortfolioCopy = {
  pageTitle: (name: string) => string;
  photoAlt: (name: string) => string;
  languagePicker: string;
  downloadDocuments: string;
  resume: string;
  exportPdf: string;
  coverLetter: string;
  downloadResumeDocx: string;
  downloadCoverLetterDocx: string;
  contactDetails: string;
  experienceDuration: (duration: string, level: string) => string;
  experienceTenure: (years: number) => string;
  seniority: Record<"junior" | "mid" | "senior" | "specialist", string>;
  summary: SectionCopy;
  experience: SectionCopy;
  education: SectionCopy;
  languages: SectionCopy;
  stack: SectionCopy;
  resumeEducation: string;
  resumeSkills: string;
  portfolioLink: string;
  technologies: string;
  projects: string;
  keyResults: string;
  showDetails: string;
  hideDetails: string;
  lastUpdated: string;
};

export const portfolioCopy: Record<PortfolioLanguage, PortfolioCopy> = {
  pt: {
    pageTitle: (name) => `Perfil de ${name}`,
    photoAlt: (name) => `Foto de ${name}`,
    languagePicker: "Idioma do portfólio",
    downloadDocuments: "Baixar documentos",
    resume: "Currículo",
    exportPdf: "Exportar currículo",
    coverLetter: "Carta de apresentação",
    downloadResumeDocx: "Currículo em Word",
    downloadCoverLetterDocx: "Carta em Word",
    contactDetails: "Informações de contato",
    experienceDuration: (duration, level) => `≈ ${duration} de experiência · Nível ${level}`,
    experienceTenure: (years) => years === 0 ? "Menos de 1 ano" : `≈ ${years} ${years === 1 ? "ano" : "anos"}`,
    seniority: { junior: "Júnior", mid: "Pleno", senior: "Sênior", specialist: "Especialista" },
    summary: { title: "Resumo", subtitle: "Perfil profissional e áreas de atuação" },
    experience: { title: "Experiência profissional", subtitle: "Projetos recentes, impacto e tecnologias chave" },
    education: { title: "Educação", subtitle: "Formação acadêmica e programas recentes" },
    languages: { title: "Idiomas", subtitle: "Proficiência em comunicação" },
    stack: { title: "Stack técnico", subtitle: "Principais ecossistemas em que atuo" },
    resumeEducation: "Formação",
    resumeSkills: "Competências técnicas",
    portfolioLink: "Portfólio",
    technologies: "Tecnologias",
    projects: "Projetos",
    keyResults: "Resultados-chave",
    showDetails: "Ver detalhes",
    hideDetails: "Ocultar detalhes",
    lastUpdated: "Última atualização",
  },
  en: {
    pageTitle: (name) => `${name} | Portfolio`,
    photoAlt: (name) => `Photo of ${name}`,
    languagePicker: "Portfolio language",
    downloadDocuments: "Download documents",
    resume: "Resume",
    exportPdf: "Export resume",
    coverLetter: "Cover letter",
    downloadResumeDocx: "Resume in Word",
    downloadCoverLetterDocx: "Cover letter in Word",
    contactDetails: "Contact information",
    experienceDuration: (duration, level) => `≈ ${duration} of experience · ${level}`,
    experienceTenure: (years) => years === 0 ? "Less than 1 year" : `≈ ${years} ${years === 1 ? "year" : "years"}`,
    seniority: { junior: "Junior", mid: "Mid-level", senior: "Senior", specialist: "Specialist" },
    summary: { title: "Summary", subtitle: "Professional profile and areas of expertise" },
    experience: { title: "Professional Experience", subtitle: "Recent projects, impact, and technologies" },
    education: { title: "Education", subtitle: "Degrees and recent programs" },
    languages: { title: "Languages", subtitle: "Language proficiency" },
    stack: { title: "Tech Stack", subtitle: "Main tools and platforms I work with" },
    resumeEducation: "Education",
    resumeSkills: "Technical Skills",
    portfolioLink: "Portfolio",
    technologies: "Technologies",
    projects: "Projects",
    keyResults: "Key results",
    showDetails: "Show details",
    hideDetails: "Hide details",
    lastUpdated: "Last updated",
  },
};
