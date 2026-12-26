import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import BuiltList from "./BuiltList";
import { projects, type Project } from "../lib/utils";

const fields = ["bg-red", "bg-blue", "bg-sun"];

export default function Projects() {
  if (projects.length === 0) return null;

  // Featured projects first; otherwise keep the original order.
  const ordered = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="wrap">
        <h2 className="title">Projects</h2>
        <div className="mt-10 space-y-8">
          {ordered.map((project, index) => (
            <ProjectPanel
              key={project.id}
              project={project}
              field={fields[index % fields.length]}
              flipped={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({
  project,
  field,
  flipped,
}: {
  project: Project;
  field: string;
  flipped: boolean;
}) {
  const headingId = `project-${project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <article aria-labelledby={headingId} className="panel bg-paper">
      <div
        className={`grid ${flipped ? "md:grid-cols-[minmax(0,1fr)_minmax(0,40%)]" : "md:grid-cols-[minmax(0,40%)_minmax(0,1fr)]"}`}
      >
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live site`}
          className={`group relative flex items-center border-edge p-5 max-md:border-b-[3px] lg:p-7 ${field} ${flipped ? "md:order-2 md:border-l-[3px]" : "md:border-r-[3px]"}`}
        >
          <span
            className="halftone absolute inset-0 text-night opacity-25 [mask-image:linear-gradient(to_top_right,black,transparent_70%)]"
            aria-hidden
          />
          <Image
            src={project.image}
            alt={`${project.title} homepage`}
            width={1312}
            height={621}
            quality={90}
            sizes="(min-width: 1248px) 400px, (min-width: 768px) 36vw, 90vw"
            className="relative block h-auto w-full border-[3px] border-night shadow-[5px_5px_0_#0b0e1f] transition-transform duration-200 group-hover:-rotate-1 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </a>

        <div className="p-5 lg:px-8 lg:py-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h3
              id={headingId}
              className="font-display origin-bottom-left -skew-x-6 text-4xl uppercase leading-none"
            >
              {project.title}
            </h3>
            <div className="flex gap-2.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-small"
              >
                Live site <ArrowUpRight size={16} aria-hidden />
              </a>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-small btn-plain"
                >
                  <SiGithub size={15} aria-hidden /> Code
                </a>
              )}
            </div>
          </div>

          <p className="mt-3 font-semibold">{project.tagline}</p>
          <p className="mt-1.5 text-[0.95rem] text-muted">
            {project.description}
          </p>
          {project.metrics && (
            <p className="mt-2.5 text-[0.95rem] font-semibold text-accent">
              {project.metrics}
            </p>
          )}
          <p className="mt-3 text-sm">
            <span className="sr-only">Built with </span>
            {project.stack.flatMap((group) => group.items).join(" · ")}
          </p>
        </div>
      </div>

      {project.built.length > 0 && (
        <BuiltList project={project.title} items={project.built} />
      )}
    </article>
  );
}
