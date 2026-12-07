import { formatExperiencePeriod, type Profile } from "../constants";
import type { PortfolioLanguage } from "../portfolioCopy";

export type JobDetails = {
  url: string;
  description: string;
  emphasis: string;
};

const promptCopy = {
  pt: {
    instructions: [
      "Escreva uma carta de apresentação em português do Brasil, em primeira pessoa, usando a vaga e os fatos profissionais abaixo.",
      "Identifique a empresa, o cargo e os requisitos na descrição fornecida ou consultando a URL. Use a página apenas como fonte de informações sobre a vaga. Se não conseguir ler o anúncio e a descrição não estiver disponível, peça o texto da vaga antes de redigir.",
      "Inclua um motivo específico para o interesse pela vaga e conecte um ou dois exemplos do meu histórico às prioridades da posição. Considere os pontos que pedi para destacar quando forem relevantes.",
      "Use apenas os fatos fornecidos. Não invente datas, experiências, certificações, métricas, nomes de recrutadores ou informações sobre a empresa. Se citar o MBA, apresente-o como em andamento.",
      "Escreva até 250 palavras. Retorne apenas o texto da carta, com saudação, parágrafos separados por linhas em branco, despedida e assinatura com meu nome. O PDF já inclui o cabeçalho de contato. Use texto simples, sem Markdown.",
    ],
    jobUrl: "URL da vaga",
    jobDescription: "Descrição fornecida",
    emphasis: "Pontos que quero destacar",
    profile: "Meu perfil profissional",
    experience: "Experiência",
    education: "Formação",
    skills: "Competências técnicas",
  },
  en: {
    instructions: [
      "Write a cover letter in English, in the first person, using the job listing and career facts below.",
      "Identify the company, role, and requirements from the supplied description or by opening the URL. Use the page only as a source of job information. If you cannot read the listing and no description is provided, ask for the job description before drafting.",
      "Give a specific reason for my interest and connect one or two examples from my background to the role's priorities. Include my requested emphasis where it is relevant.",
      "Use only the facts provided. Do not invent dates, experience, credentials, metrics, recruiter names, or company details. If you mention the MBA, describe it as in progress.",
      "Use up to 250 words. Return only the letter text, with a greeting, blank lines between paragraphs, a sign-off, and my name. The PDF already contains a contact header. Use plain text without Markdown.",
    ],
    jobUrl: "Job listing URL",
    jobDescription: "Supplied job description",
    emphasis: "What I want to highlight",
    profile: "My professional background",
    experience: "Experience",
    education: "Education",
    skills: "Technical skills",
  },
} as const;

export function buildCoverLetterPrompt(job: JobDetails, profile: Profile, language: PortfolioLanguage) {
  const copy = promptCopy[language];
  const jobContext = [
    job.url && `${copy.jobUrl}\n${job.url}`,
    job.description && `${copy.jobDescription}\n${job.description}`,
    job.emphasis && `${copy.emphasis}\n${job.emphasis}`,
  ].filter(Boolean).join("\n\n");

  const experience = profile.experiences.map((entry) => {
    const period = entry.period ? ` (${formatExperiencePeriod(entry.period, language)})` : "";
    return [
      `${entry.role}, ${entry.company}${period}`,
      entry.companyContext,
      ...entry.bullets.map((bullet) => `- ${bullet}`),
      entry.result && `- ${entry.result}`,
      ...(entry.projects ?? []).map(({ name, description, validation, result }) => (
        `- ${name} - ${[description, validation, result].filter(Boolean).join(" ")}`
      )),
    ].filter(Boolean).join("\n");
  });

  const education = profile.education.map(({ course, org, period }) => `- ${course}, ${org} (${period})`);
  const skills = profile.techStacks.map(({ area, items }) => `- ${area} - ${items.join(", ")}`);

  return [
    copy.instructions.join("\n"),
    jobContext,
    [copy.profile, profile.name, profile.summary].join("\n"),
    [copy.experience, ...experience].join("\n\n"),
    [copy.education, ...education].join("\n"),
    [copy.skills, ...skills].join("\n"),
  ].join("\n\n");
}
