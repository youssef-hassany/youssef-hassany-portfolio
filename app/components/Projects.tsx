import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { projects } from "../lib/utils";

type Project = (typeof projects)[number];

export default function Projects() {
  if (projects.length === 0) return null;

  // Featured projects first; otherwise keep the original order.
  const ordered = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );

  return (
    <section id="projects" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>

      <div className="mt-8 divide-y divide-line">
        {ordered.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            priority={index === 0}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  priority,
}: {
  project: Project;
  priority: boolean;
}) {
  const headingId = `project-${project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <article aria-labelledby={headingId} className="py-12 first:pt-0 last:pb-0">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live site`}
        className="block max-w-lg overflow-hidden rounded-xl border border-line bg-soft"
      >
        <Image
          src={project.image}
          alt={`${project.title} homepage`}
          // Placeholder ratio only; the real image's own ratio is used once
          // loaded (h-auto), so nothing is cropped.
          width={1440}
          height={900}
          quality={90}
          priority={priority}
          sizes="(min-width: 560px) 512px, 100vw"
          className="block h-auto w-full"
        />
      </a>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 id={headingId} className="text-2xl font-semibold">
          {project.title}
        </h3>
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
        aria-label={`Technologies used in ${project.title}`}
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
      {project.metrics && (
        <p className="mt-3 font-medium text-accent">{project.metrics}</p>
      )}

      {project.built && project.built.length > 0 && (
        <>
          <h4 className="mt-10 font-semibold">What I built</h4>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 marker:text-accent">
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
