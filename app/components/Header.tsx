import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Spider } from "./Doodles";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
  { href: "/Youssef-Hassany-Resume.pdf", label: "CV" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6"
      >
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Spider className="h-6 w-6 text-ink" />
          <span className="hidden sm:inline">Youssef Hassany</span>
        </Link>

        <div className="flex items-center gap-4 text-sm sm:gap-6 sm:text-base">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted transition-colors hover:text-ink"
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
