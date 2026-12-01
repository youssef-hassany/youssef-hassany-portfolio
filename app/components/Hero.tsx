import Image from "next/image";
import { CornerWeb, NoteArrow } from "./Doodles";

const links = [
  { href: "/Youssef-Hassany-Resume.pdf", label: "CV", external: false },
  {
    href: "https://github.com/youssef-hassany",
    label: "GitHub",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/youssef-hassany-862a37284/",
    label: "LinkedIn",
    external: true,
  },
  { href: "https://x.com/ywsf_hassany", label: "X", external: true },
  {
    href: "mailto:youssefhassany22@gmail.com",
    label: "Email",
    external: false,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-3xl px-6 pb-16 pt-16 sm:pt-24"
    >
      <CornerWeb className="pointer-events-none absolute right-0 top-0 w-48 text-ink opacity-[0.12] sm:w-64" />

      <div className="relative flex items-center gap-5">
        <div className="relative shrink-0">
          <Image
            src="/images/profile.jpg"
            alt="Youssef Hassany"
            width={96}
            height={96}
            priority
            className="h-24 w-24 rounded-full border border-line object-cover"
          />
          <p className="font-hand absolute -top-7 left-24 hidden -rotate-6 items-start gap-1 whitespace-nowrap text-2xl text-accent sm:flex">
            <NoteArrow className="mt-3 h-7 w-9 -scale-x-100 rotate-[200deg]" />
            hi, that&apos;s me
          </p>
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Youssef Hassany
          </h1>
          <p className="mt-1 text-muted">Frontend developer in Egypt</p>
        </div>
      </div>

      <div className="mt-10 max-w-2xl space-y-5 text-lg">
        <p>
          I&apos;m a frontend developer who cares about interfaces that are
          fast, accessible and genuinely nice to use. I work mostly with React,
          Next.js and TypeScript, and I&apos;m comfortable going full-stack with
          Node.js, PostgreSQL and Prisma when a project needs it.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="inline-flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden />
          Open to work
        </span>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="link"
            {...(l.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            {...(l.label === "CV" ? { download: true } : {})}
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
}
