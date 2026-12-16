import Image from "next/image";
import { projects, type Project } from "@/content/projects";
import { ArrowIcon, GitHubIcon } from "./Icons";
import { Monstera } from "./Fronds";

const accents = ["bg-mango", "bg-hibiscus", "bg-papaya", "bg-palm"];

function Card({ p, i, featured }: { p: Project; i: number; featured?: boolean }) {
  const headingId = `project-${p.slug}`;
  return (
    <article
      aria-labelledby={headingId}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-shell shadow-[0_1px_0_rgb(16_48_44/0.06),0_12px_32px_-18px_rgb(16_48_44/0.35)] ${
        featured ? "lg:col-span-2 lg:flex-row" : ""
      }`}
    >
      <div className={`h-1.5 w-full ${accents[i % accents.length]} ${featured ? "lg:absolute lg:top-0 lg:left-0" : ""}`} />
      <div
        className={`relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-sand-deep ${
          featured ? "lg:aspect-auto lg:w-[55%] lg:border-r lg:border-b-0" : ""
        }`}
      >
        <Image
          src={p.image.src}
          alt={p.image.alt}
          fill
          sizes={featured ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 768px) 560px, 100vw"}
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
          priority={featured}
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${featured ? "lg:p-9" : ""}`}>
        <h3 id={headingId} className="font-display text-2xl font-extrabold tracking-tight text-teal-deep">
          {p.title}
        </h3>
        <p className="mt-2 text-[1.0625rem] leading-snug font-medium text-ink">{p.pitch}</p>
        <ul className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-ink-soft">
          {p.bullets.map((b) => (
            <li key={b} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-papaya" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li
              key={s}
              className="rounded-full bg-teal/10 px-2.5 py-1 text-xs font-semibold text-teal"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-bold">
          {p.live && (
            <a
              href={p.live}
              className="inline-flex min-h-11 items-center gap-1.5 text-hibiscus-ink underline decoration-2 underline-offset-4 hover:text-teal-deep"
            >
              Live site <ArrowIcon />
              <span className="sr-only">for {p.title}</span>
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              className="inline-flex min-h-11 items-center gap-1.5 text-teal-deep underline decoration-2 underline-offset-4 hover:text-hibiscus-ink"
            >
              <GitHubIcon /> Code
              <span className="sr-only">for {p.title} on GitHub</span>
            </a>
          )}
          {p.note && <p className="text-sm font-semibold text-ink-soft">{p.note}</p>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="sway-group relative overflow-hidden py-20 sm:py-28"
    >
      <Monstera
        id="mon-projects"
        className="pointer-events-none absolute -top-8 -right-16 w-64 rotate-[200deg] text-palm/15 sm:w-96"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-sm font-bold tracking-[0.2em] text-papaya-ink uppercase">
          Selected work
        </p>
        <h2 id="projects-heading" className="mt-2 font-display text-4xl font-extrabold tracking-tight text-teal-deep sm:text-5xl">
          Projects
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          Agents, real-time systems and infrastructure I designed, built and shipped.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((p, i) => (
            <Card key={p.slug} p={p} i={i} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
