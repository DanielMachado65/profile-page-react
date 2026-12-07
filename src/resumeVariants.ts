export const targetedResumes = [
  {
    id: "techLead",
    label: "Tech Lead",
    headline: "Tech Lead, Customer Acquisition and Activation",
    summary: "Tech Lead with experience leading customer acquisition and activation teams and aligning engineering priorities with Product. Used funnel metrics and A/B tests to guide product decisions. Led the move to a checkout microservice and started adopting the outbox pattern to run security checks in the background.",
    projectOrder: ["strapi", "outbox", "checkout", "onboarding", "julia"],
  },
  {
    id: "seniorEngineer",
    label: "Senior Software Engineer",
    headline: "Senior Software Engineer, Backend and Full Stack",
    summary: "Software engineer with experience building distributed services and full-stack applications. At Clicksign, led a checkout migration to a microservice using Amazon SQS and implemented a conversational AI assistant using distributed queues and Redis. Also built a messaging service in TypeScript and Go and developed HR and time-tracking software with Ruby and React.",
    projectOrder: ["checkout", "julia", "outbox", "onboarding", "strapi"],
  },
] as const;

export type TargetedResume = (typeof targetedResumes)[number];
export type ResumeVariant = "base" | TargetedResume["id"];
