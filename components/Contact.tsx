import { site } from "@/content/site";
import { PalmCorner } from "./Fronds";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const btn =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark sway-group relative overflow-hidden bg-teal-deep text-sand"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 85% 110%, rgb(242 120 75 / 0.55), transparent 70%), radial-gradient(ellipse 40% 50% at 10% 120%, rgb(224 69 123 / 0.35), transparent 70%)",
        }}
      />
      <PalmCorner
        flip
        className="pointer-events-none absolute -top-10 -right-14 w-52 sm:w-72"
        color="#05201e"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="font-display text-sm font-bold tracking-[0.2em] text-mango uppercase">Contact</p>
        <h2 id="contact-heading" className="mt-2 max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
          Let&apos;s build something people use.
        </h2>
        <p className="mt-4 max-w-xl text-lg text-sand/90">
          The fastest way to reach me is email. I read every message.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <a href={`mailto:${site.email}`} className={`${btn} bg-mango text-ink`}>
              <MailIcon /> {site.email}
            </a>
          </li>
          <li>
            <a href={site.linkedin} className={`${btn} border-2 border-sand/70`}>
              <LinkedInIcon /> LinkedIn
            </a>
          </li>
          <li>
            <a href={site.github} className={`${btn} border-2 border-sand/70`}>
              <GitHubIcon /> GitHub
            </a>
          </li>
        </ul>
      </div>
      <footer className="relative border-t border-sand/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-sand/80 sm:px-6">
          <p>&copy; 2026 Vikaas Venkatesh</p>
          <p>Built with Next.js and a lot of mango.</p>
        </div>
      </footer>
    </section>
  );
}
