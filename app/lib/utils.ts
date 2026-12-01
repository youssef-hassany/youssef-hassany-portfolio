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
      { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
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
  "MongoDB",
  "SQL",
  "Prisma",
];
