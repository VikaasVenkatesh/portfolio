import { experience } from "@/content/experience";

const dots = ["bg-mango", "bg-hibiscus", "bg-papaya", "bg-palm"];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-sand-deep/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-sm font-bold tracking-[0.2em] text-papaya-ink uppercase">
          Where I&apos;ve worked
        </p>
        <h2 id="experience-heading" className="mt-2 font-display text-4xl font-extrabold tracking-tight text-teal-deep sm:text-5xl">
          Experience
        </h2>
        <ol className="mt-10 border-l-2 border-teal/25 pl-0">
          {experience.map((r, i) => (
            <li key={r.company + r.dates} className="relative pb-10 pl-7 last:pb-0 sm:pl-10">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[9px] size-4 rounded-full ring-4 ring-sand ${dots[i % dots.length]}`}
              />
              <div className="grid gap-1 md:grid-cols-[11rem_1fr] md:gap-8">
                <p className="text-sm font-bold text-papaya-ink md:pt-1">{r.dates}</p>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-teal-deep sm:text-2xl">
                    {r.url ? (
                      <a href={r.url} className="underline decoration-mango decoration-2 underline-offset-4 hover:text-hibiscus-ink">
                        {r.company}
                      </a>
                    ) : (
                      r.company
                    )}
                  </h3>
                  <p className="font-semibold text-ink">{r.title}</p>
                  <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">{r.summary}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
