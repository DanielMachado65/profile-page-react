import { Phone, Mail, Github, Linkedin, Instagram } from "lucide-react";
import {
  localize,
  portfolioCopy,
  portfolioLocales,
  type LocalizedText,
  type PortfolioLanguage,
} from "./portfolioCopy";

type ExperienceProject<Text> = {
  id: string;
  name: Text;
  description: Text;
  validation?: Text;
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
  result?: Text;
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
    return {
      start: parseMonthStart(period.start),
      end: parseMonthStart(period.end),
    };
  }

  const segments = period
    ?.split(/[–-]/)
    .map((part) => part.trim())
    .filter(Boolean);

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

export function formatExperiencePeriod(
  period: ExperiencePeriod,
  language: PortfolioLanguage,
  separator = " – ",
) {
  if (typeof period === "string") return formatPeriod(period, separator);

  const { start, end } = extractPeriodRange(period);
  if (!start) return "";
  const formatter = new Intl.DateTimeFormat(portfolioLocales[language].tag, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  if (!end) {
    return localize(
      {
        pt: `Início em ${formatter.format(start)}`,
        en: `Started ${formatter.format(start)}`,
      },
      language,
    );
  }
  return start === end
    ? formatter.format(start)
    : `${formatter.format(start)}${separator}${formatter.format(end)}`;
}

export function formatExperienceTenure(
  period: ExperiencePeriod | undefined,
  language: PortfolioLanguage,
) {
  if (!period || typeof period === "string") {
    const years = getApproximateTenureYears(period);
    return years === undefined
      ? undefined
      : portfolioCopy[language].experienceTenure(years);
  }

  const { start, end } = extractPeriodRange(period);
  if (!start || !end || end < start) return undefined;

  const first = new Date(start);
  const last = new Date(end);
  // Month-only LinkedIn ranges count both the starting and ending months.
  const months =
    (last.getUTCFullYear() - first.getUTCFullYear()) * 12 +
    last.getUTCMonth() -
    first.getUTCMonth() +
    1;
  const locale = portfolioLocales[language].tag;
  const formatUnit = (value: number, unit: "year" | "month") =>
    new Intl.NumberFormat(locale, {
      style: "unit",
      unit,
      unitDisplay: "long",
    }).format(value);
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
  saoPaulo: {
    pt: "Estado de São Paulo, Brasil",
    en: "São Paulo State, Brazil",
  },
};

const profile = {
  name: "Daniel Machado Pintos",
  title: {
    pt: "Líder técnico e engenheiro de software sênior",
    en: "Tech Lead and Senior Software Engineer",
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
    pt: "Líder técnico e engenheiro full stack com experiência em aquisição e ativação de clientes. Trabalhei com Produto para analisar o funil de aquisição e avaliar mudanças com testes A/B. Desenvolvi um serviço de mensageria em TypeScript e Go, criei aplicações com Ruby e React e migrei sistemas monolíticos para microsserviços.",
    en: "Tech Lead and full-stack software engineer with experience in customer acquisition and activation. Worked with Product to review funnel metrics and evaluate changes through A/B tests. Built a messaging service in TypeScript and Go, developed applications with Ruby and React, and migrated monolithic systems to microservices.",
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
        "TypeScript",
        "Go",
        "Java",
        "Python",
        "JavaScript (Node.js / NestJS)",
        { pt: "Microsserviços", en: "Microservices" },
        "GraphQL",
        "gRPC",
        "REST",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
        "RabbitMQ",
        "Kafka",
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
        "Amazon SQS",
        "Amazon SNS",
        "Google Cloud",
        "Docker",
        "Kubernetes",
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
          pt: "Liderei a equipe de aquisição e ativação de clientes e segui como líder técnico de uma das duas equipes após a divisão.",
          en: "Led the customer acquisition and activation team and remained technical lead for one of the two teams after the split.",
        },
        {
          pt: "Trabalhei com Produto e as demais áreas envolvidas para alinhar prioridades com Engenharia. Usei dados do funil para orientar decisões de produto e avaliar testes A/B no VWO, com feature flags no Unleash.",
          en: "Worked with the product manager and other stakeholders to align product and engineering priorities. Used funnel data to inform product decisions and evaluate A/B tests in VWO, with feature flags in Unleash.",
        },
      ],
      result: {
        pt: "A conversão em contratação de planos subiu de 11% para 16%, um ganho de 5 pontos percentuais.",
        en: "Plan purchase conversion rose from 11% to 16%, a gain of 5 percentage points.",
      },
      projects: [
        {
          id: "strapi",
          name: {
            pt: "CMS para experimentação e recomendação de planos",
            en: "CMS for experimentation and plan recommendations",
          },
          description: {
            pt: "Liderei a implantação do Strapi para que Produto pudesse conduzir seus próprios experimentos, testar componentes por grupo de usuários e gerenciar recomendações de planos.",
            en: "Led the Strapi rollout so Product could run experiments independently of Engineering, test components with different groups of users, and manage plan recommendations.",
          },
          link: {
            label: { pt: "Ver seleção de planos", en: "View plan selection" },
            href: "https://app.clicksign.com/app/checkout/accounts/905268/plans",
          },
        },
        {
          id: "checkout",
          name: "Fast Checkout",
          description: {
            pt: "Liderei a migração do Fast Checkout do monólito para um microsserviço com Amazon SQS e comunicação pela rede interna.",
            en: "Led the migration of Fast Checkout from the monolith to a microservice using Amazon SQS and internal networking.",
          },
          validation: {
            pt: "Automatizei a validação do checkout com Cypress e testes de integração com K9.",
            en: "Automated checkout validation with Cypress and K9 integration tests.",
          },
          result: {
            pt: "O tempo de contratação caiu para menos de 3 minutos. O tempo de resposta de referência foi de 220 ms por requisição, e houve melhorias na observabilidade e no monitoramento.",
            en: "Customers could complete a purchase in under 3 minutes. The reference response time was 220 ms per request, and observability and monitoring improved.",
          },
          link: {
            label: { pt: "Ver Fast Checkout", en: "View Fast Checkout" },
            href: "https://app.clicksign.com/app/fast_checkout/email?plan=start_50",
          },
        },
        {
          id: "onboarding",
          name: { pt: "Cadastro simplificado", en: "Simplified sign-up" },
          description: {
            pt: "Simplifiquei com a equipe o cadastro e os primeiros passos para que novos usuários pudessem conhecer o valor do produto logo no primeiro contato.",
            en: "Built a simpler sign-up and onboarding flow with the team so new users could see the product’s value during their first interaction.",
          },
          result: {
            pt: "O número de documentos das contas teve um aumento de 4% em contas trial",
            en: "The number of documents trial accounts sent for signature rose by 4%.",
          },
          link: {
            label: { pt: "Ver cadastro", en: "View sign-up" },
            href: "https://app.clicksign.com/signup?self_onboarding=true",
          },
        },
        {
          id: "outbox",
          name: {
            pt: "Padrão Outbox para validações de segurança",
            en: "Outbox pattern for security checks",
          },
          description: {
            pt: "Iniciei a adoção do padrão Outbox com Amazon SNS para que a consulta de segurança à Receita Federal pudesse rodar em segundo plano enquanto o usuário seguia no fluxo.",
            en: "Started adopting the outbox pattern with Amazon SNS so users could continue while security checks with Brazil’s Federal Revenue Service ran in the background.",
          },
        },
        {
          id: "julia",
          name: {
            pt: "Júlia, assistente de IA conversacional",
            en: "Júlia, conversational AI assistant",
          },
          description: {
            pt: "Implementei a Júlia, assistente de IA que orientava clientes na compra de planos, com processamento distribuído por filas, integração com n8n e registros no Redis.",
            en: "Implemented the logic behind Júlia, a conversational AI assistant that helped customers choose and purchase plans. Used distributed queues, n8n, and Redis.",
          },
          result: {
            pt: "As recomendações da Júlia a clientes que consideravam o Start aumentaram em 5% as contratações com upgrade para o Plus.",
            en: "Júlia’s recommendations increased purchases with a Start-to-Plus upgrade by 5%.",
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
      company: "Sem Parar Corpay",
      location: { pt: "São Paulo (Brasil)", en: "São Paulo (Brazil)" },
      period: { start: "2023-10", end: "2025-08" },
      bullets: [
        {
          pt: "Desenvolvi o sistema central do app, incluindo a consulta veicular, que usava filas para processar solicitações em uma arquitetura distribuída.",
          en: "Developed the app’s core system, including a vehicle history lookup that used queues to process requests across a distributed backend.",
        },
        {
          pt: "Entreguei um serviço de mensagens em TypeScript e Go e uma biblioteca de rastreamento de usuários integrada com AWS, RabbitMQ e Google Cloud.",
          en: "Delivered a messaging service written in TypeScript and Go and a user tracking library integrated with AWS, RabbitMQ, and Google Cloud.",
        },
        {
          pt: "Acompanhei 2 aquisições enquanto a empresa crescia de startup para uma operação internacional.",
          en: "Worked through two acquisitions as the company grew from a startup into an international business.",
        },
      ],
      result: {
        pt: "O tempo médio da consulta veicular caiu de 30 para 5 segundos.",
        en: "Average vehicle lookup time fell from 30 seconds to 5 seconds.",
      },
      projects: [
        {
          id: "vehicle-history-lookup",
          name: { pt: "Consulta veicular", en: "Vehicle history lookup" },
          description: {
            pt: "Liderei a migração das telas da consulta veicular do front-end monolítico para aplicações modulares.",
            en: "Led the migration of the vehicle lookup screens from the monolithic frontend to modular applications.",
          },
          link: {
            label: { pt: "Ver exemplo de consulta", en: "View sample vehicle lookup" },
            href: "https://www.olhonocarro.com.br/test-drive/6b171bd358690f93131e2aaa/",
          },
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
        en: "Joined Chiligum before it became a VidMob subsidiary.",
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
          en: "Built creative automation features in Ruby, scaling solutions in Elixir, Java modules for media pipelines, and React frontends using an in-house design system.",
        },
        {
          pt: "Acompanhei a aquisição internacional e trabalhei por dois meses presencialmente em Nova York.",
          en: "Worked through the international acquisition and spent two months on-site in New York.",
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
          en: "Maintained and extended HR and time-tracking systems with a Ruby backend and a React frontend.",
        },
        {
          pt: "Melhorei o desempenho, corrigi problemas críticos e entreguei funcionalidades de forma incremental.",
          en: "Improved performance, resolved critical issues, and delivered features incrementally.",
        },
        {
          pt: "Usei Google Cloud para implantar, monitorar e escalar o produto mantendo sua estabilidade.",
          en: "Deployed, monitored, and scaled the product on Google Cloud while maintaining stability.",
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
          en: "Maintained and improved agronomy software on a short-term contract.",
        },
        {
          pt: "Corrigi problemas, aprimorei funcionalidades e dei suporte a serviços de rastreamento de eventos geológicos.",
          en: "Fixed bugs, improved features, and supported geological event tracking services.",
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
          pt: "Mantive e evoluí uma plataforma de venda de ingressos para eventos.",
          en: "Maintained and extended an event ticketing platform.",
        },
        {
          pt: "Desenvolvi um novo checkout, migrei o site legado para uma aplicação de página única (SPA) e movi a infraestrutura para AWS.",
          en: "Built a new checkout flow, migrated the legacy site to a single-page application, and moved the infrastructure to AWS.",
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
          en: "Developed speech recognition solutions with TensorFlow and Dialogflow and contributed to AI and blockchain projects.",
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
    result: exp.result && localize(exp.result, language),
    projects: exp.projects?.map(
      ({ id, name, description, validation, result, link }) => ({
        id,
        name: localize(name, language),
        description: localize(description, language),
        validation: validation && localize(validation, language),
        result: result && localize(result, language),
        link: link && { ...link, label: localize(link.label, language) },
      }),
    ),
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
      location:
        "location" in entry ? localize(entry.location, language) : undefined,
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
