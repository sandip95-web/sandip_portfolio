import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sandeep Maharjan | Backend Developer & Software QA",
    short_name: "Sandeep Maharjan",
    description:
      "Sandeep Maharjan — Backend Developer with 2+ years of experience in Node.js, Express, TypeScript, and MongoDB, plus Full-Stack React/Next.js and Software QA.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0F172A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
    categories: [
      "portfolio",
      "backend developer",
      "nodejs",
      "qa",
      "software testing",
      "web development",
    ],
    lang: "en",
    dir: "ltr",
    scope: "/",
  };
}
