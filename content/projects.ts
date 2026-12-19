// Edit project content here. Components read from this file only.
// Copy rule: no em dashes anywhere.

export type Project = {
  slug: string;
  title: string;
  pitch: string;
  bullets: string[];
  stack: string[];
  live?: string;
  github?: string;
  /** Shown when there is no public link, e.g. dates or a short note. */
  note?: string;
  image: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "should-i-apply",
    title: "Should I Apply?",
    pitch:
      "A recruiting agent that scores every live role on a16z speedrun's jobs board against your resume.",
    bullets: [
      "Each role gets an Apply, Stretch or Skip verdict, a fit score, reasons that cite both the posting and the resume, and hard blockers called out in red.",
      "A founder view ranks a candidate shortlist for any live role, with fit reasons and the main risk for each person.",
      "Resume tailoring writes a one-page resume from the candidate's own facts only, and flags any bullet that rewords beyond them.",
    ],
    stack: ["Next.js", "TypeScript", "Claude", "MCP", "Tailwind CSS"],
    live: "https://speedrun-should-i-apply.vercel.app",
    github: "https://github.com/VikaasVenkatesh/speedrun-should-i-apply",
    image: {
      src: "/projects/should-i-apply.png",
      alt: "Screenshot of the Should I Apply? landing page",
    },
  },
  {
    slug: "dunning",
    title: "Dunning",
    pitch:
      "A Pydantic AI collections agent that works an accounts-receivable queue and waits for a human before any email goes out.",
    bullets: [
      "Typed read and write tools, plus guardrails in code: tone by days past due, no unverified payment claims, and promise dates within policy. Any email or large write pauses for a reviewer to approve, edit or reject, and the agent resumes from where it stopped.",
      "Writes are retry-safe through idempotency keys backed by a UNIQUE constraint, and every model call, tool call and guardrail check is recorded in a replayable trace. All data is synthetic and no email is ever sent.",
      "On a 25-case eval suite, Claude Sonnet 5.5 passed 23 of 25, with 100% action accuracy, 0 guardrail violations in final state, and escalation precision and recall of 1.00.",
    ],
    stack: ["Python", "Pydantic AI", "FastAPI", "SQLite", "Next.js", "Claude"],
    github: "https://github.com/VikaasVenkatesh/dunning",
    image: {
      src: "/projects/dunning.png",
      alt: "Dunning title tile showing a draft email awaiting approval and eval results of 23 of 25 cases passed",
    },
  },
  {
    slug: "assaybench",
    title: "AssayBench",
    pitch:
      "A Gymnasium-style environment that tests whether LLM agents can do multi-step drug-discovery data analysis without fooling themselves.",
    bullets: [
      "Agents query a cached ChEMBL snapshot with tools, and the traps are real: mixed units, censored measurements, paginated results inside a 30-step budget, and dead-end questions the data cannot answer.",
      "33 tasks across five families, with every ground-truth answer derived by a reference solver and checked in CI, and a scorer that recomputes every metric from JSONL traces.",
      "On claude-haiku-5-5, a ReAct agent with tools solves 84.8% of tasks against 15.2% with no tools, which matches an always-refuse baseline.",
    ],
    stack: ["Python", "Gymnasium", "ChEMBL", "RDKit", "Claude"],
    github: "https://github.com/VikaasVenkatesh/assaybench",
    image: {
      src: "/projects/assaybench.png",
      alt: "AssayBench title tile showing a tool-call trace and success rates of 15.2% without tools and 84.8% with tools",
    },
  },
  {
    slug: "agent-deck",
    title: "Agent Deck",
    pitch:
      "A runner for long-running AI agents that pauses for human approval on consequential actions.",
    bullets: [
      "Built on a durable, append-only event log: every change is written first and broadcast second, so agents resume after a server restart.",
      "SSE streams resume with Last-Event-ID, and approval decisions are idempotent across phone and web.",
      "A native SwiftUI review client with an offline approval queue, plus a web dashboard that stays in sync.",
    ],
    stack: ["TypeScript", "SwiftUI", "Express", "SQLite", "Claude"],
    github: "https://github.com/VikaasVenkatesh/agent-deck",
    image: {
      src: "/projects/agent-deck.png",
      alt: "Agent Deck title tile showing an approval card with Approve and Deny buttons",
    },
  },
  {
    slug: "tavus-lead-qualifier",
    title: "Tavus Lead Qualifier",
    pitch:
      "A face-to-face video AI agent that screens leads, books the visit, and logs notes through tool calls.",
    bullets: [
      "A Tavus AI human qualifies home-services leads on a live video call and scores them hot, warm or cold.",
      "Three tool calls (qualify, book, log summary) fill a live lead panel as each one fires.",
      "A two-agent demo mode routes each AI's voice into the other's microphone, so two AI humans hold the whole call.",
    ],
    stack: ["Next.js", "TypeScript", "Tavus CVI", "Daily", "Postgres"],
    live: "https://tavus-lead-qualifier.vercel.app",
    github: "https://github.com/VikaasVenkatesh/tavus-lead-qualifier",
    image: {
      src: "/projects/tavus-lead-qualifier.png",
      alt: "Screenshot of the Tavus Lead Qualifier landing page",
    },
  },
  {
    slug: "live-ticket",
    title: "Live Ticket",
    pitch:
      "A mobile-first trading interface for live sports prediction markets, with real Polymarket prices and simulated orders.",
    bullets: [
      "Prices roll in the direction they moved, with a decaying flash and an arrow, so color is never the only cue.",
      "A spring-physics trade sheet with swipe to confirm, a keyboard path for every gesture, and a working undo.",
      "Reduced motion gets its own design, and the README reports Lighthouse 98 to 100 on mobile.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://live-ticket-psi.vercel.app",
    github: "https://github.com/VikaasVenkatesh/live-ticket",
    image: {
      src: "/projects/live-ticket.png",
      alt: "Screenshot of the Live Ticket markets feed on a phone-sized screen",
    },
  },
  {
    slug: "model-operator",
    title: "Model Operator",
    pitch:
      "A Kubernetes operator in Go that reconciles AI model deployments on k3s edge clusters.",
    bullets: [
      "A custom ModelDeployment resource with validation, defaults, a status subresource and printer columns.",
      "A level-triggered reconciler on controller-runtime that reverts drift and cleans up through owner references.",
      "Shipped as a Helm chart with templated RBAC, and demoed on a real k3s cluster.",
    ],
    stack: ["Go", "Kubernetes", "controller-runtime", "k3s", "Helm"],
    github: "https://github.com/VikaasVenkatesh/model-operator",
    image: {
      src: "/projects/model-operator.png",
      alt: "Model Operator title tile showing a ModelDeployment resource reconciling into pods",
    },
  },
  {
    slug: "bigshot-bets",
    title: "BigShot Bets",
    pitch:
      "A real-time sports arbitrage product I founded and ran for 15+ paying customers.",
    bullets: [
      "Processed 100K+ daily odds updates across 50+ sportsbooks.",
      "Redis caching cut database load 70%.",
    ],
    stack: ["React", "Flask", "PostgreSQL", "Redis", "Stripe"],
    note: "Aug 2025 to May 2026 · No public link",
    image: {
      src: "/projects/bigshot-bets.png",
      alt: "BigShot Bets title tile with odds from several sportsbooks",
    },
  },
  {
    slug: "polymarket-copy-trader",
    title: "Polymarket Copy Trader",
    pitch:
      "A paper-trading system on live Polymarket data, plus a multi-user copy-trading app.",
    bullets: [
      "A paper-trading bot that copies top traders' positions in a local database, priced from the live Polymarket API, and tracks P&L, positions and trade history.",
      "A multi-user web app that follows the most profitable traders on Polymarket's leaderboard and mirrors their largest positions with a budget you set.",
      "A public showcase of a 7-day paper run, marked to market every hour.",
    ],
    stack: ["Python", "SQLite", "Next.js", "Polymarket API"],
    live: "https://polymarket-copy-trader-beta.vercel.app/showcase",
    github: "https://github.com/VikaasVenkatesh/polymarkettradingbot",
    image: {
      src: "/projects/polymarket-copy-trader.png",
      alt: "Screenshot of the Polymarket Copy Trader showcase page with a 7-day portfolio chart",
    },
  },
];
