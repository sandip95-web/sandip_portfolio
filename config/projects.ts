import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "tiya-app",
    companyName: "Tiya App — Cafe Management System (200+ Cafes)",
    type: "Professional",
    category: ["Backend", "Full Stack"],
    shortDescription:
      "Production cafe order processing, billing, and financial tracking platform used across 200+ cafes—featuring dashboards, reporting, issue/plan/user management, and RBAC.",
    websiteLink: "https://tiyaapp.com/",
    techStack: [
      "Node.js",
      "express.js",
      "Typescript",
      "MongoDB",
      "React",
      "REST APIs",
    ],
    startDate: new Date("2024-12-01"),
    endDate: new Date("2026-09-30"),
    companyLogoImg: "/tiya-logo.svg",
    pagesInfoArr: [
      {
        title: "Order & Financial Platform",
        description:
          "Production cafe management platform for order processing, billing, financial tracking, role-based access, and admin dashboards across 200+ cafes.",
        imgArr: ["/tiya-preview.webp"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built and maintained backend services for Tiya App, a production cafe order-management and financial-tracking platform used daily by cafe owners and staff across 200+ cafes.",
        "Engineered backend modules for dashboards, sales and financial reporting, issue management, subscription plan management, and user management.",
        "Implemented authentication, authorization, and privilege management (RBAC) for owner, staff, and admin roles to control access across operations.",
        "Delivered and maintained production features using Node.js, Express.js, TypeScript, MongoDB, and React integration.",
      ],
      bullets: [
        "Production platform serving order processing, billing, and financial tracking across 200+ cafes.",
        "Built backend modules for dashboards, reporting, issue management, plan management, and user management.",
        "Implemented authentication, authorization, and privilege management for owner, staff, and admin roles.",
        "Developed sales, revenue, and transaction reporting modules.",
      ],
    },
  },
  {
    id: "gripas-tech-crm",
    companyName: "Gripas Tech — Lead & Project Management CRM",
    type: "Professional",
    category: ["Backend", "Full Stack"],
    shortDescription:
      "Enterprise CRM uniting social media and website leads, client directories, and milestones—with status-driven SMS/email lead pools, Redis caching, BullMQ, and RBAC.",
    websiteLink: "https://crm.gripastech.com/",
    techStack: [
      "Node.js",
      "express.js",
      "Typescript",
      "MongoDB",
      "Redis",
      "BullMQ",
      "REST APIs",
      "Performance Testing",
    ],
    startDate: new Date("2024-12-01"),
    endDate: new Date("2026-09-30"),
    companyLogoImg: "/gripas-logo.png",
    pagesInfoArr: [
      {
        title: "CRM Pipelines & Reporting",
        description:
          "Status-driven lead pools with automated SMS/email actions, client project directories, and role-based dashboards.",
        imgArr: ["/gripas-logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Independently designed and developed the backend of a CRM system that brings social media and website leads, client information, project records, and milestones into one unified system.",
        "Developed lead management and a lead pool where automated actions—including SMS and email—depend on each lead's status.",
        "Built a client project directory, project history, dashboards, reporting, and role-based privilege management for owner, staff, and admin roles.",
        "Implemented Redis caching, BullMQ background queues, and conducted load testing to investigate performance bottlenecks and improve responsiveness and scalability.",
      ],
      bullets: [
        "Developed lead management and a status-driven lead pool triggering SMS and email workflows.",
        "Built client project directories, dashboards, sales reporting, and RBAC for owner, staff, and admin roles.",
        "Integrated Redis caching and BullMQ queues for responsive background processing.",
        "Conducted load testing to isolate bottlenecks and optimize backend scalability.",
      ],
    },
  },
  {
    id: "silver6",
    companyName: "Silver6 — E-commerce Admin Backend",
    type: "Professional",
    category: ["Backend", "Full Stack", "Web Dev"],
    shortDescription:
      "E-commerce admin APIs for products, orders, leads, and privilege management—featuring dashboards, sales/top-product/coupon reports, and response caching.",
    websiteLink: "https://silver6nepal.com/",
    techStack: [
      "Node.js",
      "express.js",
      "MongoDB",
      "Next.js",
      "REST APIs",
      "Typescript",
    ],
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-12-01"),
    companyLogoImg: "/silver6-logo.svg",
    pagesInfoArr: [
      {
        title: "E-Commerce Admin & Analytics",
        description:
          "Admin APIs for products, orders, leads, and privilege management with cached sales and coupon analytics.",
        imgArr: ["/silver6-logo.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Developed admin APIs for product catalogs, order handling, lead tracking, and privilege management with email/password authentication.",
        "Built dashboards and sales reporting modules covering total sales, revenue, top-performing products, and coupon usage.",
        "Implemented caching to speed up heavy report calculations and improve API response times alongside Next.js integration.",
      ],
      bullets: [
        "Developed admin APIs for products, order handling, leads, and privilege management.",
        "Implemented secure email/password authentication and role-based access.",
        "Built sales dashboards covering total sales, revenue, top products, and coupon usage.",
        "Used caching to accelerate report calculations and API responses.",
      ],
    },
  },
  {
    id: "opencart-qa-automation",
    companyName: "OpenCart — QA & Test Automation",
    type: "Personal",
    category: ["QA & Testing", "Web Dev"],
    shortDescription:
      "End-to-end QA project starting with exploratory testing (no SRS), authoring test plans, test cases, RTM, and bug reports, plus Playwright + TypeScript POM automation.",
    githubLink: "https://github.com/sandip95-web/opencart-qa-automation",
    techStack: [
      "Playwright",
      "Typescript",
      "Manual Testing",
      "Test Plans",
      "Test Scenarios & Cases",
      "RTM",
      "Google Sheets",
      "Jira",
    ],
    startDate: new Date("2024-09-01"),
    endDate: new Date("2024-11-30"),
    companyLogoImg: "/opencart-original.png",
    pagesInfoArr: [
      {
        title: "Exploratory Testing & RTM",
        description:
          "Learned the application via exploratory and ad hoc testing with no SRS, then authored test plans, test cases, scenarios, RTM, and bug reports.",
        imgArr: ["/opencart-original.png"],
      },
      {
        title: "Playwright POM Automation Suite",
        description:
          "Automated functional tests built with Playwright and TypeScript using Page Object Model (POM) and reusable test data.",
        imgArr: ["/opencart-original.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "OpenCart QA & Test Automation is a comprehensive quality assurance project developed during Software QA training at TechAxis.",
        "With no Software Requirements Specification (SRS) available, used exploratory and ad hoc testing to learn the e-commerce application, then authored structured Test Plans and Test Cases.",
        "Documented test scenarios, a Requirements Traceability Matrix (RTM), and reproducible bug reports organized in Google Sheets and Jira.",
        "Built automated functional tests using Playwright and TypeScript with a Page Object Model (POM) structure and reusable test data.",
      ],
      bullets: [
        "Used exploratory and ad hoc testing to map application behavior without an SRS, then wrote the Test Plan and Test Cases.",
        "Documented test scenarios, a Requirements Traceability Matrix (RTM), and detailed bug reports.",
        "Executed functional testing on user registration, shopping cart, checkout, and search workflows.",
        "Built automated functional tests using Playwright and TypeScript with Page Object Model (POM) and reusable test data.",
      ],
    },
  },
  {
    id: "caregiver-academia",
    companyName: "Caregiver Academia",
    type: "Professional",
    category: ["Backend", "Full Stack"],
    shortDescription:
      "Caregiver CRM & Compliance Management System with role-based access (SUPER_ADMIN, RECEPTIONIST, COUNSELOR), fee management, and automated background jobs.",
    websiteLink: "https://caregiveracademia.com/",
    techStack: [
      "Node.js",
      "Typescript",
      "express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
    ],
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-11-30"),
    companyLogoImg: "/caregiver-logo.svg",
    pagesInfoArr: [
      {
        title: "Caregiver CRM & Compliance",
        description:
          "Care Home Compliance Management System with automated fee processing and RBAC.",
        imgArr: ["/caregiver-preview.webp"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Caregiver Academia is a Caregiver CRM and Care Home Compliance Management System engineered for operational efficiency and reliable compliance tracking.",
        "Built backend functionality for managing CRM data, operational workflows, and business operations using Node.js, Express.js, and TypeScript.",
        "Implemented role-based access control (RBAC) with granular authentication and authorization for users including SUPER_ADMIN, RECEPTIONIST, and COUNSELOR.",
        "Designed and managed MongoDB schemas, document relationships, and data validation using Mongoose.",
        "Developed fee and payment management business logic for calculating course fees, payment plans, and tracking outstanding dues.",
        "Engineered automated background tasks and scheduled jobs for processing and tracking fee statuses and deadline alerts.",
        "Architected the application using TypeScript with reusable middleware, schema validation, centralized error handling, and consistent API responses.",
      ],
      bullets: [
        "Built backend functionality for managing CRM data and business operations using Node.js, Express, and TypeScript.",
        "Implemented role-based access for SUPER_ADMIN, RECEPTIONIST, and COUNSELOR roles.",
        "Designed and managed MongoDB schemas, relationships, and data validation using Mongoose.",
        "Engineered fee and payment management modules for calculating dues and payment tracking.",
        "Built automated background tasks and scheduled jobs for tracking outstanding fees.",
        "Organized backend architecture with reusable middleware, validation, error handling, and uniform responses.",
      ],
    },
  },
];

export const featuredProjects = [
  Projects.find((p) => p.id === "tiya-app")!,
  Projects.find((p) => p.id === "gripas-tech-crm")!,
  Projects.find((p) => p.id === "silver6")!,
  Projects.find((p) => p.id === "opencart-qa-automation")!,
];
