import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiSass,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiCloudflare,
} from "react-icons/si";
import { Database } from "lucide-react";

type Skill = { name: string; icon: IconType | typeof Database };

const groups: { label: string; note: string; look: string; skills: Skill[] }[] = [
  {
    label: "Frontend",
    note: "What people see and use",
    look: "bg-blue text-white lg:col-span-2",
    skills: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Sass", icon: SiSass },
    ],
  },
  {
    label: "Backend",
    note: "What makes it all work",
    look: "bg-sun text-night",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    label: "Data and storage",
    note: "Where everything lives",
    look: "bg-red text-white lg:col-span-3",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "SQL", icon: Database },
      { name: "Prisma", icon: SiPrisma },
      { name: "Cloudflare R2", icon: SiCloudflare },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-soft py-20 sm:py-28">
      <div className="wrap">
        <h2 className="title">Skills</h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.label}
              className={`panel relative isolate overflow-hidden p-5 sm:p-8 ${group.look}`}
            >
              <div
                className="halftone absolute inset-0 -z-10 text-night opacity-20 [mask-image:linear-gradient(to_top_left,black,transparent_60%)]"
                aria-hidden
              />
              <h3 className="text-2xl font-bold">{group.label}</h3>
              <p>{group.note}</p>

              <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-9 sm:gap-y-7">
                {group.skills.map(({ name, icon: Icon }) => (
                  <li key={name} className="flex items-center gap-2 sm:gap-3">
                    <Icon aria-hidden className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />
                    <span className="font-semibold leading-tight sm:text-lg">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
