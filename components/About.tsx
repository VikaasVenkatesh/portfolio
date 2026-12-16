import { site } from "@/content/site";
import { Monstera } from "./Fronds";

const languages = [
  { native: "English", lang: "en", name: "English" },
  { native: "Español", lang: "es", name: "Spanish" },
  { native: "Português", lang: "pt", name: "Portuguese" },
  { native: "தமிழ்", lang: "ta", name: "Tamil" },
  { native: "తెలుగు", lang: "te", name: "Telugu" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="sway-group relative overflow-hidden py-20 sm:py-28">
      <Monstera
        id="mon-about"
        className="pointer-events-none absolute -bottom-20 -left-20 w-72 rotate-[30deg] text-hibiscus/10 sm:w-96"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.2em] text-papaya-ink uppercase">
            A little about me
          </p>
          <h2 id="about-heading" className="mt-2 font-display text-4xl font-extrabold tracking-tight text-teal-deep sm:text-5xl">
            About
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink sm:text-xl">{site.about.join(" ")}</p>
        </div>
        <div className="self-end rounded-3xl bg-teal-deep p-7 text-sand on-dark">
          <h3 className="font-display text-lg font-bold text-mango">Languages I speak</h3>
          <ul className="mt-4 space-y-3">
            {languages.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-4 border-b border-sand/15 pb-3 last:border-0 last:pb-0">
                <span lang={l.lang} className="font-display text-2xl font-bold">
                  {l.native}
                </span>
                <span className="text-sm text-sand/80">{l.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
