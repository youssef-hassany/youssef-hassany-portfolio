import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Project = {
  id: number;
  title: string;
  tagline: string;
  description: string;
  metrics: string;
  built: string[];
  stack: { label: string; items: string[] }[];
  image: string;
  liveUrl: string;
  githubUrl?: string; // add your HatComics repo link here if it's public
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Tailor",
    tagline: "AI-powered task management that fits your team.",
    description:
      "An AI-powered task management platform that transforms team goals into actionable tasks and recommends suitable members based on their skills, qualifications, workload, and work history.",
    metrics:
      "Built around intelligent task generation, team-aware assignment recommendations, and GitHub workflow integration.",
    built: [
      "Integrated Google Gemini API to transform natural-language goals into structured task proposals for admin review and approval.",
      "Developed an intelligent assignment engine that ranks team members based on skills, proficiency levels, qualification scores, workload, availability, and work history.",
      "Designed a unified task architecture supporting AI-generated, manually created, and GitHub-imported tasks.",
      "Integrated GitHub App to import repository issues and link them to Tailor tasks.",
      "Implemented GitHub webhook processing with signature verification, event deduplication, background job queuing, and automated task status updates.",
      "Designed a relational database architecture for groups, memberships, roles, skills, tasks, and contribution-based qualification scoring.",
      "Built a points and qualification system that tracks member contributions and informs future task recommendations.",
      "Built a Model Context Protocol (MCP) server enabling AI agents such as Claude Code and Cursor to interact with Tailor, exposing tools to retrieve groups and tasks, generate AI-powered task proposals, suggest assignees, and create, assign, update, and manage tasks through authenticated, permission-controlled operations.",
    ],
    stack: [
      {
        label: "Frontend",
        items: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        label: "Backend and data",
        items: ["PostgreSQL", "Drizzle ORM"],
      },
      {
        label: "AI and integrations",
        items: ["Google Gemini API", "GitHub App", "GitHub Webhooks"],
      },
    ],
    image: "/images/tailor.png",
    liveUrl: "https://tailor.opsh.io",
    featured: true,
  },
  {
    id: 2,
    title: "HatComics",
    tagline: "A social home for comic book fans.",
    description:
      "A full-stack platform where comic readers review and rate what they read, write their own blogs, and get recommendations shaped around their taste.",
    metrics:
      "Live in production with 600+ registered users and 1,200+ reviews.",
    built: [
      "Designed and built the whole application: user-generated content, comic reviews, ratings and community interactions.",
      "Modeled the interconnected entities in PostgreSQL with Prisma ORM.",
      "Integrated Clerk for authentication and session management.",
      "Built a nested commenting system that works across both posts and reviews.",
      "Built ratings and reviews with dynamic average score calculations.",
      "Created a blog system with two ways to write: a rich text editor, or a composer inspired by Twitter threads.",
      "Added content management and moderation tools for administrators.",
      "Stored images and files on Cloudflare R2.",
    ],
    stack: [
      {
        label: "Frontend",
        items: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        label: "Backend and data",
        items: ["PostgreSQL", "Prisma", "Cloudflare R2", "Clerk"],
      },
    ],
    image: "/images/hat-comics.png",
    liveUrl: "https://hat-comics.com",
    featured: true,
  },
];

export const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Sass",
  "Node.js",
  "Express",
  "NestJS",
  "Python",
  "MongoDB",
  "SQL",
  "Prisma",
];
