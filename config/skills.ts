import { Icons } from "@/components/common/icons";

export type SkillCategory =
  | "Backend Development"
  | "Tools & Workflow"
  | "QA & Automation";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
  category: SkillCategory;
}

export const skillsUnsorted: skillsInterface[] = [
  // Backend & Core Engineering
  {
    name: "Node.js",
    description:
      "2+ years building production REST APIs, asynchronous services, and business logic serving 200+ cafes and enterprise CRMs.",
    rating: 5,
    icon: Icons.nodejs,
    category: "Backend Development",
  },
  {
    name: "Express.js",
    description:
      "Architecting modular RESTful endpoints, centralized error handling, authentication, authorization, and RBAC.",
    rating: 5,
    icon: Icons.express,
    category: "Backend Development",
  },
  {
    name: "TypeScript",
    description:
      "Type-safe development across backend architectures, API schemas, full-stack apps, and Playwright test suites.",
    rating: 5,
    icon: Icons.typescript,
    category: "Backend Development",
  },
  {
    name: "JavaScript",
    description:
      "Core foundation across Node.js backends, React/Next.js frontends, async flows, and browser automation.",
    rating: 5,
    icon: Icons.javascript,
    category: "Backend Development",
  },
  {
    name: "MongoDB & Mongoose",
    description:
      "Schema design, aggregations, indexing, document relationships, and data modeling for production apps.",
    rating: 5,
    icon: Icons.mongodb,
    category: "Backend Development",
  },
  {
    name: "REST APIs & RBAC",
    description:
      "Design and implementation of secure RESTful services with Authentication, Authorization, RBAC, and Zod validation.",
    rating: 5,
    icon: Icons.link,
    category: "Backend Development",
  },
  {
    name: "PostgreSQL & SQL",
    description:
      "Relational database design, SQL queries, data normalization, and Prisma ORM integration.",
    rating: 4,
    icon: Icons.postgresql,
    category: "Backend Development",
  },
  {
    name: "Redis & BullMQ",
    description:
      "In-memory caching and background job queues to eliminate bottlenecks and speed up API responses.",
    rating: 4,
    icon: Icons.redis,
    category: "Backend Development",
  },
  {
    name: "Stripe Integration",
    description:
      "Implementing payment flows, checkout sessions, and transaction handling in Node.js backends.",
    rating: 4,
    icon: Icons.billing,
    category: "Backend Development",
  },
  {
    name: "NestJS",
    description:
      "Structured TypeScript backend architecture with dependency injection and modular service design.",
    rating: 4,
    icon: Icons.nestjs,
    category: "Backend Development",
  },
  {
    name: "Prisma & Zod",
    description:
      "Type-safe ORM modeling, migrations, and runtime schema validation for API integrity.",
    rating: 4,
    icon: Icons.prisma,
    category: "Backend Development",
  },
  {
    name: "GraphQL & Django",
    description:
      "Working knowledge of GraphQL schemas/resolvers, Python scripting, and basic Django backends.",
    rating: 3,
    icon: Icons.graphql,
    category: "Backend Development",
  },

  // Frontend, CI/CD & Tools
  {
    name: "React.js & Next.js",
    description:
      "Building responsive full-stack web interfaces, admin dashboards, and SSR/App Router applications.",
    rating: 4,
    icon: Icons.react,
    category: "Tools & Workflow",
  },
  {
    name: "HTML 5 & CSS 3",
    description:
      "Semantic markup, responsive layouts, Tailwind CSS styling, and clean UI implementation.",
    rating: 4,
    icon: Icons.html5,
    category: "Tools & Workflow",
  },
  {
    name: "Git, GitHub & GitLab",
    description:
      "Branching workflows, pull requests, code reviews, and collaborative version control.",
    rating: 4,
    icon: Icons.git,
    category: "Tools & Workflow",
  },
  {
    name: "GitHub Actions (CI/CD)",
    description:
      "Automating build checks, lint pipelines, and continuous integration workflows.",
    rating: 4,
    icon: Icons.gitBranch,
    category: "Tools & Workflow",
  },
  {
    name: "Docker",
    description:
      "Working knowledge containerizing backend services and reproducible local environments.",
    rating: 3,
    icon: Icons.docker,
    category: "Tools & Workflow",
  },

  // QA & Automation
  {
    name: "Playwright Automation",
    description:
      "Automated functional tests using Playwright and TypeScript with Page Object Model (POM) and reusable test data.",
    rating: 5,
    icon: Icons.playwright,
    category: "QA & Automation",
  },
  {
    name: "Manual Testing & STLC",
    description:
      "Exploratory testing, SDLC/STLC, test plans, test scenarios, test cases, RTM, Equivalence Partitioning, and BVA.",
    rating: 5,
    icon: Icons.shieldCheck,
    category: "QA & Automation",
  },
  {
    name: "API Testing & Postman",
    description:
      "REST API validation, HTTP status codes, auth tokens, JSON payloads, and endpoint verification.",
    rating: 5,
    icon: Icons.postman,
    category: "QA & Automation",
  },
  {
    name: "Apache JMeter",
    description:
      "Load testing, concurrent traffic simulation, response time tracking, and bottleneck analysis.",
    rating: 4,
    icon: Icons.jmeter,
    category: "QA & Automation",
  },
  {
    name: "Zephyr & Jira",
    description:
      "Test case management, test cycles, execution reporting in Zephyr, and defect tracking in Jira.",
    rating: 4,
    icon: Icons.jira,
    category: "QA & Automation",
  },
  {
    name: "Cypress",
    description:
      "End-to-end browser testing fundamentals and UI workflow verification.",
    rating: 4,
    icon: Icons.testTube,
    category: "QA & Automation",
  },
  {
    name: "Google Sheets for QA",
    description:
      "Documenting test plans, test cases, execution logs, and Requirements Traceability Matrices (RTM).",
    rating: 4,
    icon: Icons.spreadsheet,
    category: "QA & Automation",
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = [
  skillsUnsorted.find((s) => s.name === "Node.js")!,
  skillsUnsorted.find((s) => s.name === "TypeScript")!,
  skillsUnsorted.find((s) => s.name === "Express.js")!,
  skillsUnsorted.find((s) => s.name === "MongoDB & Mongoose")!,
  skillsUnsorted.find((s) => s.name === "Playwright Automation")!,
  skillsUnsorted.find((s) => s.name === "React.js & Next.js")!,
];
