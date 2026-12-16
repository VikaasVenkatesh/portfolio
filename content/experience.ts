// Edit experience here. Components read from this file only.
// Copy rule: no em dashes anywhere.

export type Role = {
  company: string;
  url?: string;
  title: string;
  dates: string;
  summary: string;
};

export const experience: Role[] = [
  {
    company: "Merck",
    title: "Associate Technology Specialist, Digital Clinical",
    dates: "Oct 2026 to present",
    summary:
      "Seven AI and data apps in two months for clinical-operations and finance teams, including Dashboard Studio (an agent on Claude Opus via Amazon Bedrock with a validation loop) and a text-to-SQL agent made reliable with a 30-question benchmark.",
  },
  {
    company: "Spearflow",
    url: "https://spearflow.ai",
    title: "Founder & AI Engineer",
    dates: "Apr 2026 to present",
    summary:
      "AI phone agents for local businesses that answer calls, book appointments, and sync outcomes to the client's CRM, with a three-provider voice fallback.",
  },
  {
    company: "AMD",
    title: "Software Engineer I, contract",
    dates: "Sept to Oct 2026",
    summary:
      "Features on Sigma, the platform that monitors AMD's data centers, networks, and applications.",
  },
  {
    company: "Vanguard",
    title: "Cloud Engineering Intern",
    dates: "May to Aug 2025",
    summary:
      "Go and Python services for a cross-region AWS failover system processing 2M+ daily transactions.",
  },
  {
    company: "OMAL LLC",
    title: "Tech Lead, contract",
    dates: "Feb to May 2025",
    summary:
      "Led a 6-person team building a live-streaming app for an external client; cut latency 35%.",
  },
  {
    company: "Raytheon / Collins Aerospace",
    title: "Software Engineering Intern, NASA Artemis",
    dates: "Jun to Aug 2024",
    summary:
      "AR heads-up display on HoloLens with real-time telemetry and an LLM voice assistant.",
  },
];
