import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Spider } from "./Doodles";
import { resume } from "../lib/links";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
  { href: resume, label: "CV" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-night bg-paper dark:border-line">
      <nav
        aria-label="Main"
        className="wrap flex h-16 items-center justify-between gap-3"
      >
        <Link
          href="/"
          aria-label="Youssef Hassany, home"
          className="flex shrink-0 items-center gap-2"
        >
          <Spider className="h-8 w-8 text-ink" />
          <span className="font-display hidden -skew-x-6 text-xl uppercase sm:inline">
            Youssef Hassany
          </span>
        </Link>

        <div className="flex items-center gap-3 text-[0.9375rem] font-semibold max-[359px]:text-sm sm:gap-7 sm:text-base">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`py-2 decoration-accent decoration-[3px] underline-offset-8 hover:underline ${
                // The hero has its own CV button, so the smallest phones drop this one.
                item.href === resume ? "max-[359px]:hidden" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
