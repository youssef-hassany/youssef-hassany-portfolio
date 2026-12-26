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

type Skill = { name: string; icon: IconType | typeof Database; color: string };

const groups: { label: string; note: string; skills: Skill[] }[] = [
  {
    label: "Frontend",
    note: "What people see and use",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Sass", icon: SiSass, color: "#CC6699" },
    ],
  },
  {
    label: "Backend",
    note: "What makes it all work",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "currentColor" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
    ],
  },
  {
    label: "Data and storage",
    note: "Where everything lives",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQL", icon: Database, color: "currentColor" },
      { name: "Prisma", icon: SiPrisma, color: "currentColor" },
      { name: "Cloudflare R2", icon: SiCloudflare, color: "#F38020" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>

      <div className="mt-10 space-y-12">
        {groups.map((group) => (
          <div key={group.label}>
            <div className="mb-4 flex items-baseline gap-3">
              <h3 className="font-semibold">{group.label}</h3>
              <p className="text-sm text-muted">{group.note}</p>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {group.skills.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  className="flex items-center gap-3 rounded-xl border border-line bg-soft px-4 py-3.5 transition-colors hover:border-accent"
                >
                  <Icon
                    size={22}
                    color={color}
                    aria-hidden
                    className="shrink-0"
                  />
                  <span className="text-[0.95rem] font-medium">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
