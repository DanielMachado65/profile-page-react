import { Phone, Mail, Github, Linkedin, Instagram } from "lucide-react";
import {
  localize,
  portfolioCopy,
  portfolioLocales,
  type LocalizedText,
  type PortfolioLanguage,
} from "./portfolioCopy";

type ExperienceProject<Text> = {
  name: Text;
  description: Text;
  result?: Text;
  link?: { label: Text; href: string };
};

type ExperiencePeriod = string | { start: string; end?: string };

export type Experience<Text = string> = {
  role: Text;
  company: string;
  companyContext?: Text;
  location?: Text;
  period?: ExperiencePeriod;
  bullets: readonly Text[];
  projects?: readonly ExperienceProject<Text>[];
  stack: Text;
};

export function formatPeriod(period: string, separator = " – ") {
  const parts = period.split(/[–-]/).map((part) => part.trim());
  return parts[0] === parts.at(-1) ? parts[0] : parts.join(separator);
}

const yearPattern = /\b(19|20)\d{2}\b/;

function parseYearStart(value?: string) {
  const match = value?.match(yearPattern);
  return match ? Date.UTC(Number(match[0]), 0, 1) : 0;
}

function parseMonthStart(value?: string) {
  if (!value || !/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(value)) return 0;
  const [year, month] = value.split("-").map(Number);
  return Date.UTC(year, month - 1, 1);
}

export function extractPeriodRange(period?: ExperiencePeriod) {
  if (period && typeof period !== "string") {
    return { start: parseMonthStart(period.start), end: parseMonthStart(period.end) };
  }

  const segments = period?.split(/[–-]/).map((part) => part.trim()).filter(Boolean);

  return {
    start: parseYearStart(segments?.[0]),
    end: parseYearStart(segments?.at(-1)),
  };
}

function getApproximateTenureYears(period?: string) {
  if (!period || !/^\s*\d{4}\s*[–-]\s*\d{4}\s*$/.test(period)) return undefined;

  const { start, end } = extractPeriodRange(period);
  if (!start || !end || end < start) return undefined;

  return new Date(end).getUTCFullYear() - new Date(start).getUTCFullYear();
}

export function formatExperiencePeriod(period: ExperiencePeriod, language: PortfolioLanguage, separator = " – ") {
  if (typeof period === "string") return formatPeriod(period, separator);

  const { start, end } = extractPeriodRange(period);
  if (!start) return "";
  const formatter = new Intl.DateTimeFormat(portfolioLocales[language].tag, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  if (!end) {
    return localize({ pt: `Início em ${formatter.format(start)}`, en: `Started ${formatter.format(start)}` }, language);
  }
  return start === end ? formatter.format(start) : `${formatter.format(start)}${separator}${formatter.format(end)}`;
}

export function formatExperienceTenure(period: ExperiencePeriod | undefined, language: PortfolioLanguage) {
  if (!period || typeof period === "string") {
    const years = getApproximateTenureYears(period);
    return years === undefined ? undefined : portfolioCopy[language].experienceTenure(years);
  }

  const { start, end } = extractPeriodRange(period);
  if (!start || !end || end < start) return undefined;

  const first = new Date(start);
  const last = new Date(end);
  // Month-only LinkedIn ranges count both the starting and ending months.
  const months = (last.getUTCFullYear() - first.getUTCFullYear()) * 12
    + last.getUTCMonth() - first.getUTCMonth() + 1;
  const locale = portfolioLocales[language].tag;
  const formatUnit = (value: number, unit: "year" | "month") =>
    new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "long" }).format(value);
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  const parts = [
    years ? formatUnit(years, "year") : "",
    remaining ? formatUnit(remaining, "month") : "",
  ].filter(Boolean);

  return new Intl.ListFormat(locale, { type: "conjunction" }).format(parts);
}

const curitiba = { pt: "Curitiba (Brasil)", en: "Curitiba (Brazil)" };
const university = {
  pt: "UFPR — Universidade Federal do Paraná",
  en: "UFPR — Federal University of Paraná",
};
const educationLocation = {
  curitiba: { pt: "Curitiba, Brasil", en: "Curitiba, Brazil" },
  saoPaulo: { pt: "Estado de São Paulo, Brasil", en: "São Paulo State, Brazil" },
};

const profile = {
  name: "Daniel Machado Pintos",
  title: {
    pt: "Líder técnico · Engenheiro de software",
    en: "Tech Lead · Software Engineer",
  },
  photo: "https://github.com/danielmachado65.png",
  portfolioUrl: "https://danielmachado65.github.io/profile-page-react/",
  contacts: [
    {
      id: "phone",
      label: { pt: "Telefone", en: "Phone" },
      value: "+55 41 99887-8877",
      href: "tel:+5541998878877",
    },
    {
      id: "email",
      label: { pt: "E-mail", en: "Email" },
      value: "danielmachadopintos@gmail.com",
      href: "mailto:danielmachadopintos@gmail.com",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/danielmachado65",
      href: "https://github.com/danielmachado65",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/daniel-machado-pintos",
      href: "https://www.linkedin.com/in/daniel-machado-pintos",
    },
  ],
  summary: {
    pt: "Líder técnico e engenheiro de software full stack com experiência em liderança de equipes, aquisição de clientes e experimentação orientada por métricas. Atuação com Ruby, Go, Elixir, TypeScript, Vue.js e React, além de arquitetura de microsserviços, sistemas de recomendação, IA e infraestrutura na AWS.",
    en: "Tech Lead and full-stack software engineer with experience leading teams, building customer acquisition flows, and running data-driven experiments. Hands-on experience with Ruby, Go, Elixir, TypeScript, Vue.js, React, microservices, recommendation systems, AI, and AWS infrastructure.",
  },
  education: [
    {
      course: {
        pt: "MBA em Gestão de Negócios",
        en: "MBA in Business Management",
      },
      org: {
        pt: "USP/Esalq — Universidade de São Paulo",
        en: "USP/Esalq — University of São Paulo",
      },
      location: educationLocation.saoPaulo,
      period: { pt: "Em andamento", en: "In progress" },
    },
    {
      course: {
        pt: "Pós-graduação em Análise de Sistemas de Computação",
        en: "Postgraduate Program in Computer Systems Analysis",
      },
      org: university,
      location: educationLocation.curitiba,
      period: { pt: "jan. de 2024 – out. de 2025", en: "Jan 2024 – Oct 2025" },
    },
    {
      course: {
        pt: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
        en: "Undergraduate Technology Degree in Systems Analysis and Development",
      },
      org: university,
      location: educationLocation.curitiba,
      period: "2017–2020",
    },
  ],
  languages: [
    { name: { pt: "Português", en: "Portuguese" }, level: "native" },
    { name: { pt: "Inglês", en: "English" }, level: "intermediate" },
    { name: { pt: "Espanhol", en: "Spanish" }, level: "basic" },
  ],
  techStacks: [
    {
      id: "backend",
      area: "Back-end",
      items: [
        "Ruby",
        "Elixir",
        "Python",
        "Go",
        "JavaScript (Node.js / NestJS)",
        "TypeScript",
        "GraphQL",
        "gRPC",
        "REST",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
        "RabbitMQ",
        "Kafka",
        "Docker",
        "Kubernetes",
        { pt: "Microsserviços", en: "Microservices" },
      ],
    },
    {
      id: "frontend",
      area: "Front-end",
      items: [
        "React",
        "Vue.js",
        "Angular",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Sass",
        "Bootstrap",
      ],
    },
    {
      id: "cloud",
      area: { pt: "DevOps e nuvem", en: "DevOps and Cloud" },
      items: [
        "AWS",
        "Amazon SQS / SNS",
        "Google Cloud",
        "Terraform",
        "Pulumi",
        "CI/CD",
        "Linux",
        "Nginx",
      ],
    },
    {
      id: "observability",
      area: {
        pt: "Observabilidade e experimentação",
        en: "Observability and Experimentation",
      },
      items: [
        "Datadog",
        "Grafana",
        "PostHog",
        "Metabase",
        "Google Tag Manager",
        "Unleash",
        "VWO",
      ],
    },
  ],
  // Ordem da experiência mais recente para a mais antiga.
  experiences: [
    {
      role: { pt: "Líder técnico", en: "Tech Lead" },
      company: "Clicksign",
      location: { pt: "São Paulo (Brasil)", en: "São Paulo (Brazil)" },
      period: { start: "2025-11", end: "2026-12" },
      bullets: [
        {
          pt: "Liderei a equipe de aquisição e ativação de clientes e, após a divisão em duas equipes, segui como líder técnico de uma delas. Alinhei prioridades de produto e engenharia com PM e VL.",
          en: "Led the customer acquisition and activation team. After it split in two, continued as tech lead for one team and aligned product and engineering priorities with the PM and VL.",
        },
        {
          pt: "Usei métricas do funil de aquisição para orientar decisões de produto e avaliar testes A/B no VWO, com feature flags gerenciadas no Unleash.",
          en: "Used acquisition funnel metrics to guide product decisions and evaluate A/B tests in VWO, with feature flags managed in Unleash.",
        },
      ],
      projects: [
        {
          name: {
            pt: "CMS para experimentação e recomendação de planos",
            en: "CMS for experimentation and plan recommendations",
          },
          description: {
            pt: "Liderei a implantação do Strapi para testar componentes por grupo de usuários e gerenciar recomendações de planos.",
            en: "Led the Strapi rollout to test components by user cohort and manage plan recommendations.",
          },
          result: {
            pt: "A conversão em contratação de planos subiu de 11% para 16% (+5 p.p.). Produto passou a conduzir experimentos sem depender de Engenharia.",
            en: "Plan purchase conversion rose from 11% to 16% (+5 percentage points). Product could run experiments independently of Engineering.",
          },
          link: {
            label: { pt: "Ver seleção de planos", en: "View plan selection" },
            href: "https://app.clicksign.com/app/checkout/accounts/905268/plans",
          },
        },
        {
          name: "Fast Checkout",
          description: {
            pt: "Liderei a migração do Fast Checkout do monólito para um microsserviço com Amazon SQS e rede interna. Automatizei a validação com Cypress e K9.",
            en: "Led the Fast Checkout migration from the monolith to a microservice using Amazon SQS and internal networking. Automated validation with Cypress and K9.",
          },
          result: {
            pt: "A jornada de contratação caiu para menos de 3 minutos, com tempo de resposta de referência de 220 ms por requisição e melhorias de observabilidade e monitoramento.",
            en: "The purchase flow took under 3 minutes, with a 220 ms reference response time per request and improved observability and monitoring.",
          },
          link: {
            label: { pt: "Ver Fast Checkout", en: "View Fast Checkout" },
            href: "https://app.clicksign.com/app/fast_checkout/email?plan=start_50",
          },
        },
        {
          name: { pt: "Cadastro simplificado", en: "Simplified sign-up" },
          description: {
            pt: "Desenvolvi com o time um cadastro e onboarding simplificados para mostrar o valor do produto na primeira interação.",
            en: "Helped build a simplified sign-up and onboarding flow to demonstrate product value on the first interaction.",
          },
          result: {
            pt: "O envio de documentos para assinatura por contas em teste aumentou 7%.",
            en: "Documents sent for signature by trial accounts increased by 7%.",
          },
          link: {
            label: { pt: "Ver cadastro", en: "View sign-up" },
            href: "https://app.clicksign.com/signup?self_onboarding=true",
          },
        },
        {
          name: {
            pt: "Padrão Outbox para validações de segurança",
            en: "Outbox pattern for security checks",
          },
          description: {
            pt: "Iniciei a adoção do padrão Outbox com Amazon SNS para executar validações de segurança na Receita Federal de forma assíncrona, sem bloquear o fluxo do usuário.",
            en: "Initiated adoption of the outbox pattern with Amazon SNS so security checks with Brazil’s Federal Revenue Service could run in the background while users continued through the flow.",
          },
        },
        {
          name: {
            pt: "Júlia, assistente de IA conversacional",
            en: "Júlia, conversational AI assistant",
          },
          description: {
            pt: "Implementei a Júlia, assistente de IA para aquisição de produtos, com processamento distribuído por filas, integração com n8n e registros no Redis.",
            en: "Implemented Júlia, a conversational AI assistant for purchasing products, using distributed queues, n8n, and Redis.",
          },
          result: {
            pt: "Ao recomendar o Plus a clientes que consideravam o Start, a Júlia aumentou em 5% as contratações com upgrade de Start para Plus.",
            en: "By recommending Plus to customers considering Start, Júlia increased purchases involving a Start-to-Plus upgrade by 5%.",
          },
          link: {
            label: {
              pt: "Ver assistente Júlia",
              en: "View the Júlia assistant",
            },
            href: "https://app.clicksign.com/onboarding/ai/chat",
          },
        },
      ],
      stack: {
        pt: "Ruby, Go, Vue.js, AWS (SQS e SNS), Terraform, Docker, Datadog, PostHog, Google Tag Manager (GTM), Metabase, Grafana, Unleash, VWO, Strapi, Cypress, K9, n8n e Redis.",
        en: "Ruby, Go, Vue.js, AWS (SQS and SNS), Terraform, Docker, Datadog, PostHog, Google Tag Manager (GTM), Metabase, Grafana, Unleash, VWO, Strapi, Cypress, K9, n8n, and Redis.",
      },
    },
    {
      role: {
        pt: "Desenvolvedor de software sênior (DevOps)",
        en: "Senior Software Developer (DevOps)",
      },
      company: "Olho no Carro → Gringo → Sem Parar",
      location: { pt: "São Paulo (Brasil)", en: "São Paulo (Brazil)" },
      period: { start: "2023-10", end: "2025-08" },
      bullets: [
        {
          pt: "Evoluí o sistema central do app e liderei a migração de front-ends monolíticos para aplicações modulares.",
          en: "Developed the core system behind the app and led the migration from monolithic front ends to modular front-end applications.",
        },
        {
          pt: "Entreguei um serviço de mensagens em TypeScript e Go e uma biblioteca de rastreamento de usuários integrada com AWS, RabbitMQ e Google Cloud.",
          en: "Delivered a messaging service in TypeScript and Go and a user tracking library integrated with AWS, RabbitMQ, and Google Cloud.",
        },
        {
          pt: "Acompanhei 2 aquisições enquanto a empresa crescia de startup para uma operação internacional.",
          en: "Worked through two company acquisitions as the business grew from a startup to international scale.",
        },
      ],
      stack:
        "TypeScript (NestJS), React, Node, Go, Elixir, Flutter, RabbitMQ, AWS Lambda & Lambda@Edge, microservices, MongoDB, PostgreSQL, EventBridge; Infra: AWS (API Gateway, SQS, SES, ECS, ECR, EC2…), Pulumi, Docker.",
    },
    {
      role: {
        pt: "Desenvolvedor full stack sênior (DevOps)",
        en: "Senior Full-Stack Developer (DevOps)",
      },
      company: "VidMob",
      companyContext: {
        pt: "Atuação iniciada na Chiligum, que se tornou subsidiária da VidMob.",
        en: "Started at Chiligum, which later became a VidMob subsidiary.",
      },
      location: {
        pt: "São Paulo (BR) / Nova York (EUA)",
        en: "São Paulo (Brazil) / New York (US)",
      },
      period: { start: "2021-01", end: "2023-10" },
      bullets: [
        {
          pt: "Migrei sistemas monolíticos para microsserviços, melhorando o desempenho e a escalabilidade de aplicações de automação criativa.",
          en: "Migrated monolithic systems to microservices, improving performance and scalability for creative automation applications.",
        },
        {
          pt: "Desenvolvi automações criativas em Ruby, soluções de escalabilidade em Elixir, módulos Java para pipelines de mídia e front-ends React com design system próprio.",
          en: "Worked on creative automation in Ruby, scalability in Elixir, Java modules for media pipelines, and React front ends using an in-house design system.",
        },
        {
          pt: "Acompanhei a aquisição internacional e trabalhei por dois meses presencialmente em Nova York.",
          en: "Worked through the international acquisition, including two months on-site in New York.",
        },
      ],
      stack:
        "Ruby (Rails, Sinatra DDL), TypeScript (Node), Elixir (Phoenix), Angular, React, Sidekiq, Docker, Java (Maven), microservices, Vector, MongoDB, PostgreSQL, GraphQL; Infra: AWS (CloudFormation, Lambda, EC2, API Gateway…), Terraform.",
    },
    {
      role: {
        pt: "Desenvolvedor full stack pleno",
        en: "Mid-Level Full-Stack Developer",
      },
      company: "Pontomais",
      location: curitiba,
      period: { start: "2020-07", end: "2021-01" },
      bullets: [
        {
          pt: "Mantive e evoluí sistemas de RH e controle de ponto com Ruby no back-end e React no front-end.",
          en: "Maintained and developed HR and time-tracking systems using Ruby on the back end and React on the front end.",
        },
        {
          pt: "Melhorei o desempenho, corrigi problemas críticos e entreguei funcionalidades de forma incremental.",
          en: "Improved performance, fixed critical issues, and delivered features incrementally.",
        },
        {
          pt: "Usei Google Cloud para implantar, monitorar e escalar o produto mantendo sua estabilidade.",
          en: "Used Google Cloud to deploy, monitor, and scale the product while maintaining stability.",
        },
      ],
      stack: "Ruby, React; Infra: Google Cloud.",
    },
    {
      role: {
        pt: "Desenvolvedor full stack pleno (contrato)",
        en: "Mid-Level Full-Stack Developer (Contract)",
      },
      company: "Checkplant Sistemas",
      location: { pt: "Pelotas, RS (Brasil)", en: "Pelotas, RS (Brazil)" },
      period: { start: "2020-03", end: "2020-07" },
      bullets: [
        {
          pt: "Mantive e evoluí sistemas para agronomia em um contrato de curto prazo.",
          en: "Completed a short-term contract maintaining and improving agronomy software.",
        },
        {
          pt: "Corrigi problemas, aprimorei funcionalidades e dei suporte a serviços de rastreamento de eventos geológicos.",
          en: "Fixed bugs, improved features, and supported services that track geological events.",
        },
      ],
      stack:
        "Ruby, Elixir, Java (Maven), TypeScript (NestJS), React; Infra: AWS (Terraform, EventBridge).",
    },
    {
      role: {
        pt: "Desenvolvedor full stack (júnior a pleno)",
        en: "Full-Stack Developer (Junior to Mid-Level)",
      },
      company: "Social Wave",
      location: curitiba,
      period: { start: "2018-10", end: "2020-02" },
      bullets: [
        {
          pt: "Mantive e evoluí uma plataforma de venda de ingressos para eventos orgânicos.",
          en: "Maintained and developed an event ticketing platform.",
        },
        {
          pt: "Desenvolvi um novo checkout, migrei o site legado para uma aplicação de página única (SPA) e movi a infraestrutura para AWS.",
          en: "Built a new checkout flow, migrated a legacy site to a modern single-page application, and moved infrastructure to AWS.",
        },
      ],
      stack: "Ruby (Rails & Padrino), React (MobX), React Native.",
    },
    {
      role: {
        pt: "Desenvolvedor full stack júnior",
        en: "Junior Full-Stack Developer",
      },
      company: "Grupo ABL",
      location: curitiba,
      period: { start: "2018-02", end: "2018-11" },
      bullets: [
        {
          pt: "Atuei em projetos de IA e blockchain e desenvolvi soluções de reconhecimento de fala com TensorFlow e Dialogflow.",
          en: "Worked on AI and blockchain projects and developed speech recognition solutions with TensorFlow and Dialogflow.",
        },
      ],
      stack: "Java, Python.",
    },
  ] satisfies readonly Experience<LocalizedText>[],
} as const;

export const contactMeta = {
  phone: {
    icon: Phone,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  email: {
    icon: Mail,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  github: {
    icon: Github,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  linkedin: {
    icon: Linkedin,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  instagram: {
    icon: Instagram,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  default: {
    icon: Mail,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
} as const;

export const languageMeta = {
  native: {
    percent: 100,
    bar: "from-blue-500 via-blue-600 to-blue-700",
    track: "bg-blue-100",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-100 text-blue-700",
    label: { pt: "Nativo", en: "Native" },
    caption: { pt: "Fluência nativa", en: "Native fluency" },
  },
  advanced: {
    percent: 85,
    bar: "from-blue-400 via-blue-500 to-blue-600",
    track: "bg-blue-100/80",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    label: { pt: "Avançado", en: "Advanced" },
    caption: {
      pt: "Comunica com alta proficiência",
      en: "High proficiency in communication",
    },
  },
  intermediate: {
    percent: 65,
    bar: "from-blue-300 via-blue-400 to-blue-500",
    track: "bg-blue-100/70",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    label: { pt: "Intermediário", en: "Intermediate" },
    caption: {
      pt: "Boa compreensão com ajustes pontuais",
      en: "Good comprehension with occasional clarification",
    },
  },
  basic: {
    percent: 40,
    bar: "from-blue-200 via-blue-300 to-blue-400",
    track: "bg-blue-100/60",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    label: { pt: "Básico", en: "Basic" },
    caption: { pt: "Conhecimentos fundamentais", en: "Foundational knowledge" },
  },
} as const;

function localizeExperience(
  exp: Experience<LocalizedText>,
  language: PortfolioLanguage,
): Experience {
  return {
    ...exp,
    role: localize(exp.role, language),
    companyContext:
      exp.companyContext && localize(exp.companyContext, language),
    location: exp.location && localize(exp.location, language),
    bullets: exp.bullets.map((bullet) => localize(bullet, language)),
    projects: exp.projects?.map(({ name, description, result, link }) => ({
      name: localize(name, language),
      description: localize(description, language),
      result: result && localize(result, language),
      link: link && { ...link, label: localize(link.label, language) },
    })),
    stack: localize(exp.stack, language),
  };
}

export function getProfile(language: PortfolioLanguage) {
  return {
    ...profile,
    title: localize(profile.title, language),
    contacts: profile.contacts.map((contact) => ({
      ...contact,
      label: localize(contact.label, language),
    })),
    summary: localize(profile.summary, language),
    education: profile.education.map((entry) => ({
      ...entry,
      course: localize(entry.course, language),
      org: localize(entry.org, language),
      location: "location" in entry ? localize(entry.location, language) : undefined,
      period: localize(entry.period, language),
    })),
    languages: profile.languages.map(({ name, level }) => ({
      name: localize(name, language),
      level,
      levelLabel: localize(languageMeta[level].label, language),
      caption: localize(languageMeta[level].caption, language),
    })),
    techStacks: profile.techStacks.map((stack) => ({
      ...stack,
      area: localize(stack.area, language),
      items: stack.items.map((item) => localize(item, language)),
    })),
    experiences: profile.experiences.map((experience) =>
      localizeExperience(experience, language),
    ),
  };
}

export type Profile = ReturnType<typeof getProfile>;
