"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Spider } from "./Doodles";
import { resume } from "../lib/links";

const sections = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** The section crossing the middle of the screen, or null while on the hero. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(target.id === "home" ? null : target.id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of ["home", ...sections.map((s) => s.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Header() {
  const active = useActiveSection();
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="pointer-events-none sticky top-3 z-40 -mb-16 sm:top-4"
    >
      <div className="wrap">
        <nav
          aria-label="Main"
          className="nav-bar font-display pointer-events-auto relative flex h-16 items-stretch border-[3px] border-edge bg-paper uppercase shadow-[5px_5px_0_var(--cast)]"
        >
          <a
            href="#home"
            aria-label="Youssef Hassany, back to top"
            className="group flex items-stretch"
          >
            <span className="flex w-14 items-center justify-center max-[359px]:w-12 border-r-[3px] border-edge bg-red text-white">
              <Spider
                className="h-9 w-9 transition-transform duration-300 group-hover:rotate-180 motion-reduce:transition-none"
                body="#fff"
              />
            </span>
            <span className="flex items-center whitespace-nowrap px-3 text-lg max-[359px]:px-2 max-[359px]:text-base sm:px-5 sm:text-xl md:text-2xl">
              <span className="-skew-x-6">Youssef Hassany</span>
            </span>
          </a>

          <div className="ml-auto hidden items-center gap-1 px-4 md:flex">
            {sections.map(({ id, label }) => {
              const current = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={current ? "location" : undefined}
                  className={`group relative isolate px-4 py-1.5 text-lg tracking-wide ${current ? "text-night" : ""}`}
                >
                  {current && (
                    <motion.span
                      layoutId="nav-current"
                      className="absolute inset-0 -z-10 bg-sun"
                      style={{ skewX: -12 }}
                      transition={
                        still
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 500, damping: 34 }
                      }
                    />
                  )}
                  <span className="block -skew-x-6">{label}</span>
                  {!current && (
                    <span className="absolute inset-x-4 bottom-1 h-[3px] origin-left -skew-x-12 scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 motion-reduce:transition-none" />
                  )}
                </a>
              );
            })}
          </div>

          <a
            href={resume}
            download
            className="hidden items-center gap-2 border-l-[3px] border-edge bg-sun px-5 text-lg tracking-wide text-night transition-colors hover:bg-white md:flex"
          >
            <Download size={18} strokeWidth={2.75} aria-hidden />
            <span className="-skew-x-6">CV</span>
          </a>

          <div className="ml-auto flex w-14 max-[359px]:w-12 border-l-[3px] border-edge md:ml-0">
            <ThemeToggle />
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex w-14 items-center justify-center max-[359px]:w-12 border-l-[3px] border-edge bg-sun text-night md:hidden"
          >
            {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>

          {open && (
            <div
              id="mobile-menu"
              className="absolute -inset-x-[3px] top-[calc(100%+0.5rem)] border-[3px] border-edge bg-paper shadow-[5px_5px_0_var(--cast)] md:hidden"
            >
              {sections.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className={`block border-b-[3px] border-edge px-5 py-3 text-2xl ${active === id ? "bg-soft" : ""}`}
                >
                  <span className="block -skew-x-6">{label}</span>
                </a>
              ))}
              <a
                href={resume}
                download
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 bg-sun px-5 py-3 text-2xl text-night"
              >
                <Download size={22} strokeWidth={2.75} aria-hidden />
                <span className="-skew-x-6">Download CV</span>
              </a>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
