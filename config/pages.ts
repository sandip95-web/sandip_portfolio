import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to Sandeep Maharjan's portfolio website.",
    metadata: {
      title: "Home",
      description:
        "Sandeep Maharjan — Backend Developer (Node.js, TypeScript, MongoDB) | Full-Stack & Software QA.",
    },
  },
  skills: {
    title: "Skills",
    description:
      "Backend engineering, databases, payments, React/Next.js frontend, CI/CD, and Software QA & automation.",
    metadata: {
      title: "Skills",
      description:
        "Sandeep Maharjan's skills across Node.js, TypeScript, MongoDB, PostgreSQL, Redis, Stripe, React, Next.js, Playwright, Cypress, and JMeter.",
    },
  },
  projects: {
    title: "Projects",
    description:
      "Production backend platforms, full-stack web apps, and Software QA automation suites.",
    metadata: {
      title: "Projects",
      description:
        "Sandeep Maharjan's production backend systems (Tiya App, Gripas CRM, Silver6, Caregiver Academia) and OpenCart QA automation suite.",
    },
  },
  experience: {
    title: "Experience",
    description:
      "2+ years building production Node.js/TypeScript backend systems, RBAC APIs, Redis caching, and load testing.",
    metadata: {
      title: "Experience",
      description:
        "Sandeep Maharjan's backend and full-stack engineering experience at Gripas Marketing and AGI InfoTech.",
    },
  },
  education: {
    title: "Education, Certifications & References",
    description:
      "B.Sc. CSIT degree, TechAxis Software QA training, achievements, and verified mentor reference.",
    metadata: {
      title: "Education, Certifications & References",
      description:
        "Sandeep Maharjan's academic qualifications, TechAxis QA training, achievements, and QA mentor reference.",
    },
  },
  contact: {
    title: "Contact",
    description:
      "Let's connect — open to Backend Developer, Full-Stack, and Software QA opportunities.",
    metadata: {
      title: "Contact",
      description:
        "Contact Sandeep Maharjan for Backend Developer, Full-Stack, and Software QA opportunities.",
    },
  },
  contributions: {
    title: "Contributions",
    description: "Open-source contributions and community involvement.",
    metadata: {
      title: "Contributions",
      description: "Sandeep Maharjan's contributions.",
    },
  },
  resume: {
    title: "Resume",
    description:
      "Sandeep Maharjan's resume — Backend Developer | Full-Stack & Software QA.",
    metadata: {
      title: "Resume",
      description: "Sandeep Maharjan's resume.",
    },
  },
  blogs: {
    title: "Blogs",
    description: "Technical writings and engineering notes.",
    metadata: {
      title: "Blogs",
      description: "Sandeep Maharjan's blog.",
    },
  },
};
