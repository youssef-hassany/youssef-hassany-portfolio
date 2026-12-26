import Image from "next/image";
import { Download } from "lucide-react";
import { links, resume } from "../lib/links";
import { CornerWeb, Spider } from "./Doodles";
import Skyline from "./Skyline";
import WebWall from "./WebWall";

export default function Hero() {
  return (
    <WebWall className="relative isolate overflow-hidden bg-sky text-white">
      {/* Scene */}
      <div
        className="absolute -right-24 top-10 -z-10 aspect-square w-[34rem] rounded-full bg-[var(--moon)] sm:right-[2%] lg:w-[42rem]"
        aria-hidden
      />
      <div
        className="halftone absolute inset-0 -z-10 text-night opacity-25 [mask-image:linear-gradient(to_top,black,transparent_75%)]"
        aria-hidden
      />
      <CornerWeb className="pointer-events-none absolute right-0 top-0 -z-10 w-44 opacity-45 sm:w-72 lg:w-[34rem]" />
      <Skyline className="city-rise absolute inset-x-0 bottom-0 -z-10 h-52 w-full sm:h-64 lg:h-80" />

      <div className="wrap grid items-center gap-x-12 gap-y-14 pb-36 pt-28 sm:pt-32 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)] lg:pb-44 lg:pt-28">
        <div>
          <h1 className="font-display origin-bottom-left -skew-x-6 text-[clamp(3.75rem,9.5vw,8.25rem)] uppercase leading-[0.98] [text-shadow:0.045em_0.045em_0_#0b0e1f]">
            <span className="enter-left block">Youssef</span>{" "}
            <span className="enter-right block">Hassany</span>
          </h1>
          <p className="enter-up mt-6 text-xl font-bold sm:text-2xl">
            Software developer in Egypt
          </p>
          <p className="enter-up mt-3 max-w-xl text-lg">
            I&apos;m a software developer who loves to build stuff. I like
            taking an idea all the way to something people can actually use, from
            the interface down to the database. I work with React, Next.js and
            TypeScript, along with NestJS, Python and PostgreSQL.
          </p>

          <div className="enter-up mt-8 flex flex-wrap gap-3">
            <a href={resume} download className="btn">
              <Download size={18} aria-hidden /> Download CV
            </a>
            {links.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                className="btn btn-plain"
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon size={18} aria-hidden /> {label}
              </a>
            ))}
          </div>
        </div>

        <div className="enter-photo relative mx-auto w-full max-w-[17rem] md:max-w-none">
          <div className="relative rotate-2 border-4 border-night bg-white p-2 shadow-[10px_10px_0_#0b0e1f]">
            <Image
              src="/images/profile.jpg"
              alt="Youssef Hassany"
              width={720}
              height={900}
              priority
              sizes="(min-width: 1024px) 368px, 272px"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <p className="font-hand absolute -bottom-5 -left-4 flex items-center gap-2 border-[3px] border-night bg-sun px-4 py-1.5 text-lg font-bold text-night">
              <span className="h-2.5 w-2.5 rounded-full bg-[#138a3d]" aria-hidden />
              Open to work
            </p>
          </div>
          <Balloon />
        </div>
      </div>

      {/* Spider on its thread */}
      <div
        className="sway pointer-events-none absolute left-[56%] top-0 hidden flex-col items-center lg:flex"
        aria-hidden
      >
        <span className="h-36 w-0.5 bg-white" />
        <Spider className="-mt-1 h-14 w-14 rotate-180 text-night dark:text-white" body="currentColor" />
      </div>
    </WebWall>
  );
}

function Balloon() {
  return (
    <p className="enter-pop font-hand absolute -top-8 -left-6 -rotate-3 rounded-[50%] border-[3px] border-night bg-white px-6 py-3 text-lg font-bold text-night lg:-left-14">
      Hi, that&apos;s me!
      <svg
        viewBox="0 0 30 28"
        className="absolute -bottom-[22px] right-9 w-7"
        aria-hidden
      >
        <path d="M2 0 C6 12 14 22 28 27 C22 18 20 10 20 0Z" fill="#fff" />
        <path
          d="M2 3 C6 13 14 22 28 27 C22 18 20 10 20 2"
          fill="none"
          stroke="#0b0e1f"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </p>
  );
}
