import { Phone, Mail, Github, Linkedin, Instagram } from "lucide-react";

export type ExperienceProject = {
  name: string;
  description: string;
  link?: { label: string; href: string };
};

export type Experience = {
  role: string;
  company: string;
  companyContext?: string;
  location?: string;
  period?: string;
  bullets: readonly string[];
  projects?: readonly ExperienceProject[];
  stack: string;
};

export function formatPeriod(period: string, separator = " – ") {
  const parts = period.split(/[–-]/).map((part) => part.trim());
  return parts[0] === parts.at(-1) ? parts[0] : parts.join(separator);
}

export const profile = {
  name: "Daniel Machado Pintos",
  title: "Tech Lead · Software Engineer",
  photo: "https://github.com/danielmachado65.png",
  contacts: [
    {
      label: "Telefone",
      value: "+55 41 99887-8877",
      href: "tel:+5541998878877",
    },
    {
      label: "E-mail",
      value: "danielmachadopintos@gmail.com",
      href: "mailto:danielmachadopintos@gmail.com",
    },
    {
      label: "GitHub",
      value: "github.com/danielmachado65",
      href: "https://github.com/danielmachado65",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/daniel-machado-pintos",
      href: "https://www.linkedin.com/in/daniel-machado-pintos",
    },
  ],
  summary:
    "Tech Lead e engenheiro de software full-stack com experiência em liderança de equipes, aquisição de clientes e experimentação orientada por métricas. Atuação com Ruby, Go, Elixir, TypeScript, Vue.js e React, além de arquitetura de microsserviços, sistemas de recomendação, IA e infraestrutura na AWS.",
  education: [
    {
      course: "Pós-graduação em Agile Software Development",
      org: "UFPR — Universidade Federal do Paraná",
      location: "Curitiba, Brasil",
      period: "2024–2025",
    },
    {
      course: "B.Sc. em Systems Analysis",
      org: "UFPR — Universidade Federal do Paraná",
      location: "Curitiba, Brasil",
      period: "2017–2020",
    },
  ],
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Avançado" },
    { name: "Espanhol", level: "Básico" },
  ],
  techStacks: [
    {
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
        "Microsserviços",
      ],
    },
    {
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
      area: "DevOps / Cloud",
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
      area: "Observabilidade e experimentação",
      items: ["Datadog", "Grafana", "PostHog", "Metabase", "Google Tag Manager", "Unleash", "VWO"],
    },
  ],
  // Ordem da experiência mais recente para a mais antiga.
  experiences: [
    {
      role: "Tech Lead",
      company: "Clicksign",
      bullets: [
        "Liderei um time de cinco pessoas responsável pela aquisição de clientes, alinhando prioridades entre PM, VL e engenharia.",
        "Acompanhei métricas do funil de aquisição para orientar decisões de produto e avaliar experimentos. Usei Unleash para gerenciar feature flags e VWO para testes A/B.",
      ],
      projects: [
        {
          name: "CMS de experimentação e recomendação de planos",
          description:
            "Liderei a implantação do Strapi para separar a apresentação no front-end da configuração dos experimentos. O CMS permitia controlar componentes por grupo de usuários e gerenciar planos e recomendações de produtos.",
          link: {
            label: "Ver seleção de planos",
            href: "https://app.clicksign.com/app/checkout/accounts/905268/plans",
          },
        },
        {
          name: "Fast Checkout",
          description:
            "Liderei a migração incremental do checkout do monólito para um microsserviço, com mensageria via Amazon SQS e comunicação pela rede interna. Automatizei o fluxo com Cypress e testes de integração com K9.",
          link: {
            label: "Ver Fast Checkout",
            href: "https://app.clicksign.com/app/fast_checkout/email?plan=start_50",
          },
        },
        {
          name: "Cadastro simplificado",
          description:
            "Participei do desenvolvimento de um fluxo simplificado de cadastro e onboarding, testado como experimento de aquisição de clientes.",
          link: {
            label: "Ver cadastro",
            href: "https://app.clicksign.com/signup?self_onboarding=true",
          },
        },
        {
          name: "Outbox Pattern para validações de segurança",
          description:
            "Iniciei a adoção do Outbox Pattern para publicar eventos via Amazon SNS e consultar a Receita Federal de forma assíncrona, sem interromper a jornada do usuário.",
        },
        {
          name: "Júlia, assistente conversacional de IA",
          description:
            "Implementei a lógica da assistente de aquisição de produtos, com processamento distribuído por filas, integração com o n8n e registro do processamento no Redis.",
          link: {
            label: "Ver assistente Júlia",
            href: "https://app.clicksign.com/onboarding/ai/chat",
          },
        },
      ],
      stack:
        "Ruby, Go, Vue.js, AWS (SQS e SNS), Terraform, Docker, Datadog, PostHog, Google Tag Manager (GTM), Metabase, Grafana, Unleash, VWO, Strapi, Cypress, K9, n8n e Redis.",
    },
    {
      role: "Senior Developer (Developer + DevOps)",
      company: "Olho no Carro → Gringo → Sem Parar",
      location: "São Paulo (Brasil)",
      period: "2023–2025",
      bullets: [
        "Evolução do sistema core que alimenta o app e liderança em migração de front-end de monólitos para sub-fronts modulares.",
        "Entrega de serviço de mensagens em TypeScript + Go e solução de user tracking (AWS Lambda, RabbitMQ, Google Cloud Data Lake).",
        "Vivência em 2 processos de aquisição, do estágio startup à escala internacional.",
      ],
      stack:
        "TypeScript (NestJS), React, Node, Go, Elixir, Flutter, RabbitMQ, AWS Lambda & Lambda@Edge, microservices, MongoDB, PostgreSQL, EventBridge; Infra: AWS (API Gateway, SQS, SES, ECS, ECR, EC2…), Pulumi, Docker.",
    },
    {
      role: "Senior Full-Stack Developer + DevOps",
      company: "VidMob",
      companyContext: "Atuação iniciada na Chiligum, que se tornou subsidiária da VidMob.",
      location: "São Paulo (BR) / Nova York (EUA)",
      period: "2021–2023",
      bullets: [
        "Construção e otimização de aplicações e integrações com foco em arquitetura e microserviços.",
        "Projetos em Ruby (automação criativa), Elixir (escalabilidade), módulos em Java para pipelines de mídia e front-ends em React com design system próprio.",
        "Acompanhamento de aquisição internacional e trabalho presencial em Nova York.",
      ],
      stack:
        "Ruby (Rails, Sinatra DDL), TypeScript (Node), Elixir (Phoenix), Angular, React, Sidekiq, Docker, Java (Maven), microservices, Vector, MongoDB, PostgreSQL, GraphQL; Infra: AWS (CloudFormation, Lambda, EC2, API Gateway…), Terraform.",
    },
    {
      role: "Mid-Level Full-Stack Developer",
      company: "Pontomais",
      location: "Curitiba (Brasil)",
      period: "2020–2021",
      bullets: [
        "Manutenção e evolução de sistemas de RH e controle de ponto, atuando em Ruby no back-end e React no front-end.",
        "Melhorias de performance, correção de issues críticas e entregas de features incrementais.",
        "Uso de Google Cloud para deploy, monitoramento e escalabilidade, garantindo estabilidade do produto.",
      ],
      stack: "Ruby, React; Infra: Google Cloud.",
    },
    {
      role: "Mid-Level Full-Stack Developer (Contract)",
      company: "Checkplant Sistemas",
      location: "Curitiba (Brasil)",
      period: "2020-2020",
      bullets: [
        "Contrato de curto prazo focado em manutenção e evolução de sistemas para agronomia.",
        "Atuação em bug fixing, melhorias de features e suporte a serviços de rastreio de eventos geológicos.",
      ],
      stack:
        "Ruby, Elixir, Java (Maven), TypeScript (NestJS), React; Infra: AWS (Terraform, EventBridge).",
    },
    {
      role: "Full-Stack Developer (Junior → Mid-Level)",
      company: "Social Wave",
      location: "Curitiba (Brasil)",
      period: "2018–2020",
      bullets: [
        "Manutenção e evolução de aplicação de ticketing para eventos orgânicos.",
        "Projetos chave: novo fluxo de checkout, migração de site legado para SPA moderna e migração de infraestrutura para AWS.",
      ],
      stack: "Ruby (Rails & Padrino), React (MobX), React Native.",
    },
    {
      role: "Full-Stack Developer (Junior)",
      company: "Grupo ABL",
      location: "Curitiba (Brasil)",
      period: "2017-2018",
      bullets: [
        "Atuação com IA e blockchain, desenvolvendo soluções de reconhecimento de fala com TensorFlow e DialogFlow.",
      ],
      stack: "Java, Python.",
    },
  ] satisfies readonly Experience[],
} as const;

export const contactMeta = {
  Telefone: {
    icon: Phone,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  "E-mail": {
    icon: Mail,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  GitHub: {
    icon: Github,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  LinkedIn: {
    icon: Linkedin,
    card: "border-blue-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100/70",
    iconWrap:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700",
  },
  Instagram: {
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
  Nativo: {
    percent: 100,
    bar: "from-blue-500 via-blue-600 to-blue-700",
    track: "bg-blue-100",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-100 text-blue-700",
    caption: "Fluência nativa",
  },
  Avançado: {
    percent: 85,
    bar: "from-blue-400 via-blue-500 to-blue-600",
    track: "bg-blue-100/80",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    caption: "Comunica com alta proficiência",
  },
  Intermediário: {
    percent: 65,
    bar: "from-blue-300 via-blue-400 to-blue-500",
    track: "bg-blue-100/70",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    caption: "Boa compreensão com ajustes pontuais",
  },
  Básico: {
    percent: 40,
    bar: "from-blue-200 via-blue-300 to-blue-400",
    track: "bg-blue-100/60",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    caption: "Conhecimentos fundamentais",
  },
  default: {
    percent: 50,
    bar: "from-blue-300 via-blue-400 to-blue-500",
    track: "bg-blue-100",
    iconWrap: "bg-blue-50 text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    caption: "",
  },
} as const;
