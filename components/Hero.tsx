import { site } from "@/content/site";
import Greeting from "./Greeting";
import { PalmCorner } from "./Fronds";
import {
  DownArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons";

const btn =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="on-dark sway-group relative overflow-hidden bg-teal-deep text-sand"
    >
      {/* Dusk sky: deep teal fading to a warm glow at the horizon. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #072a28 0%, #0a3936 38%, #18504a 62%, #6a5a4a 82%, #b8704e 100%)",
        }}
      />
      <PalmCorner
        className="pointer-events-none absolute -top-6 -left-10 w-56 text-teal-night/90 sm:w-80"
        color="#05201e"
      />
      <PalmCorner
        flip
        className="pointer-events-none absolute -top-10 -right-12 w-48 sm:w-72"
        color="#05201e"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-10 sm:px-6 sm:pt-28 sm:pb-14">
        <p className="font-display text-xl font-bold sm:text-2xl">
          <Greeting words={site.greetings} />
          <span> I&apos;m</span>
        </p>
        <h1
          id="hero-name"
          className="mt-2 font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl"
        >
          Vikaas Venkatesh
        </h1>
        <p className="mt-5 max-w-3xl font-display text-2xl leading-tight font-bold sm:text-4xl">
          I build AI agents that people{" "}
          <span className="text-mango">actually use.</span>
        </p>
        <p className="mt-4 max-w-2xl text-base text-sand/90 sm:text-lg">
          {site.subline.join(" ")}
        </p>

        <ul className="mt-8 flex flex-wrap gap-3" aria-label="Quick links">
          <li>
            <a href="#projects" className={`${btn} bg-mango text-ink`}>
              View projects <DownArrowIcon />
            </a>
          </li>
          <li>
            <a href={site.resume} download className={`${btn} bg-sand text-ink`}>
              <DownloadIcon /> Download resume
            </a>
          </li>
          <li>
            <a href={site.github} className={`${btn} border-2 border-sand/70 text-sand`}>
              <GitHubIcon /> GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} className={`${btn} border-2 border-sand/70 text-sand`}>
              <LinkedInIcon /> LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={`${btn} border-2 border-sand/70 text-sand`}>
              <MailIcon /> Email
            </a>
          </li>
        </ul>
      </div>

      {/* Sun setting over the water. */}
      <div aria-hidden="true" className="relative h-28 sm:h-36">
        <div
          className="absolute bottom-0 left-[70%] size-[28rem] -translate-x-1/2 translate-y-1/2 rounded-full sm:left-[78%] sm:size-[40rem]"
          style={{
            background:
              "radial-gradient(circle, rgb(242 120 75 / 0.5) 0%, rgb(242 120 75 / 0.18) 40%, transparent 68%)",
          }}
        />
        <div
          className="absolute bottom-0 left-[70%] size-40 -translate-x-1/2 translate-y-1/2 rounded-full sm:left-[78%] sm:size-64"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #ffd27a 0%, #f6b03c 38%, #f2784b 64%, #e0457b 100%)",
          }}
        />
      </div>
      <div aria-hidden="true" className="water relative h-16 sm:h-24">
        <div
          className="absolute top-0 left-[70%] h-full w-40 -translate-x-1/2 sm:left-[78%] sm:w-64"
          style={{
            background:
              "repeating-linear-gradient(180deg, rgb(246 176 60 / 0.75) 0 3px, transparent 3px 11px)",
            maskImage: "linear-gradient(180deg, black, transparent)",
            WebkitMaskImage: "linear-gradient(180deg, black, transparent)",
          }}
        />
      </div>
    </section>
  );
}
