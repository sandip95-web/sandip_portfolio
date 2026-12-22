import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "gripas-marketing",
    position: "Backend Developer",
    company: "Gripas Marketing",
    location: "Lalitpur, Nepal",
    startDate: new Date("2024-12-01"),
    endDate: new Date("2026-09-30"),
    description: [
      "Independently designed and developed a CRM backend managing social media and website leads, client records, milestones, and RBAC, alongside production services for Tiya App (200+ cafes).",
      "Implemented authentication, authorization, and role-based access control (RBAC) for owner, staff, and admin roles.",
      "Implemented Redis caching and conducted load testing to investigate performance bottlenecks and improve responsiveness and scalability.",
    ],
    achievements: [
      "Independently designed and developed the backend of a CRM system managing social media and website leads, client information, project records, and milestones.",
      "Built and maintained backend services for Tiya App, a production cafe order-management and financial-tracking platform serving 200+ cafes.",
      "Implemented authentication, authorization, and role-based access control (RBAC) for owner, staff, and admin roles.",
      "Developed dashboards and sales, revenue, and transaction reporting modules.",
      "Implemented Redis caching and conducted load testing to investigate performance bottlenecks and improve responsiveness and scalability.",
    ],
    skills: [
      "Node.js",
      "express.js",
      "Typescript",
      "MongoDB",
      "Redis",
      "REST APIs",
      "Performance Testing",
    ],
    companyUrl: "https://crm.gripastech.com/",
    logo: "/gripas-logo.png",
  },
  {
    id: "agi-infotech",
    position: "Full Stack Developer Intern",
    company: "AGI InfoTech",
    location: "Nepal",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-06-30"),
    description: [
      "Contributed to a Learning Management System (LMS) for students applying to study abroad across the MongoDB, Express.js, React, and Node.js stack.",
      "Designed REST APIs and MongoDB schemas for student profiles, applications, and document management using Node.js and Express.js.",
      "Collaborated with backend and frontend teammates to deliver LMS features over a 4-month internship.",
    ],
    achievements: [
      "Contributed to a Learning Management System built for students applying to study abroad.",
      "Designed REST APIs for student profiles, applications, and document management using Node.js and Express.js.",
      "Designed MongoDB schemas to organize student profile, application, and document data.",
      "Worked across the MongoDB, Express.js, React, and Node.js stack in a collaborative 4-month internship.",
    ],
    skills: [
      "Node.js",
      "express.js",
      "MongoDB",
      "React",
      "REST APIs",
      "Javascript",
    ],
    logo: "/logo.png",
  },
];
