import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { projects } from "../lib/utils";

export default function Projects() {
  const project = projects.find((p) => p.featured) ?? projects[0];
  if (!project) return null;

  return (
    <section id="projects" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>

      <article className="mt-8">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live site`}
          className="block overflow-hidden rounded-xl border border-line bg-soft"
        >
          <div className="relative aspect-[16/10]">
            <Image
              src={project.image}
              alt={`${project.title} homepage`}
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </a>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          <div className="flex items-center gap-5 text-sm">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1.5"
            >
              Live site <ExternalLink size={14} />
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Source code
              </a>
            )}
          </div>
        </div>

        <p className="mt-1 text-muted">{project.tagline}</p>

        <ul
          aria-label="Technologies used"
          className="mt-4 flex flex-wrap gap-2"
        >
          {project.stack
            .flatMap((group) => group.items)
            .map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line bg-soft px-3 py-1 text-sm font-medium"
              >
                {tech}
              </li>
            ))}
        </ul>
        <p className="mt-4">{project.description}</p>
        <p className="mt-3 font-medium text-accent">{project.metrics}</p>

        <h4 className="mt-10 font-semibold">What I built</h4>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 marker:text-accent">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
