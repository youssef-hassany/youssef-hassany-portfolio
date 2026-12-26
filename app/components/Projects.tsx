import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../lib/utils";

export default function Projects() {
  if (projects.length === 0) return null;

  // Featured projects first; otherwise keep the original order.
  const ordered = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 className="title">Projects</h2>
        <div className="mt-14 space-y-28">
          {ordered.map((project, index) => (
            <ProjectSpread
              key={project.title}
              project={project}
              flipped={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectSpread({
  project,
  flipped,
}: {
  project: Project;
  flipped: boolean;
}) {
  const headingId = `project-${project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <article aria-labelledby={headingId}>
      <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live site`}
            className={`relative block p-4 sm:p-8 ${flipped ? "bg-blue" : "bg-red"}`}
          >
            <span
              className="halftone absolute inset-0 text-night opacity-30 [mask-image:linear-gradient(to_top_right,black,transparent_70%)]"
              aria-hidden
            />
            <Image
              src={project.image}
              alt={`${project.title} homepage`}
              width={1312}
              height={621}
              quality={90}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="relative block h-auto w-full border-[3px] border-night shadow-[8px_8px_0_#0b0e1f] transition-transform duration-200 hover:-translate-x-1 hover:-translate-y-1 motion-reduce:transition-none"
            />
          </a>
        </div>

        <div className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}>
          <h3
            id={headingId}
            className="font-display origin-bottom-left -skew-x-6 text-5xl uppercase leading-none sm:text-6xl"
          >
            {project.title}
          </h3>
          <p className="mt-4 text-xl font-semibold leading-snug">
            {project.tagline}
          </p>
          <p className="mt-3 text-muted">{project.description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Live site <ArrowUpRight size={18} aria-hidden />
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-plain"
              >
                Source code
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-10 border-t-[3px] border-edge pt-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {project.metrics && (
            <p className="text-2xl font-bold leading-snug text-accent">
              {project.metrics}
            </p>
          )}
          <dl className="mt-6 space-y-4">
            {project.stack.map((group) => (
              <div key={group.label}>
                <dt className="text-sm text-muted">{group.label}</dt>
                <dd className="font-semibold">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        {project.built.length > 0 && (
          <div className="lg:col-span-8">
            <h4 className="text-xl font-bold">What I built</h4>
            <ul className="mt-4 list-[square] gap-x-12 pl-5 marker:text-accent sm:columns-2">
              {project.built.map((item) => (
                <li
                  key={item}
                  className="mb-4 break-inside-avoid pl-1 text-[0.95rem] leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
