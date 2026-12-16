const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-sand/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-teal-deep"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-teal-deep text-sm text-mango"
          >
            VV
          </span>
          <span className="sr-only">Vikaas Venkatesh, back to top</span>
          <span aria-hidden="true" className="hidden sm:inline">
            Vik Venkatesh
          </span>
        </a>
        <ul className="flex items-center gap-0.5 text-[0.8125rem] font-semibold sm:gap-2 sm:text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-2 py-2 text-ink transition-colors hover:bg-teal-deep hover:text-sand sm:px-3"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
