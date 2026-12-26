import { links } from "../lib/links";

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="wrap flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Youssef Hassany</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, href, external }) => (
            <li key={label}>
              <a
                href={href}
                className="inline-block py-1 decoration-sun decoration-2 underline-offset-4 hover:underline"
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
