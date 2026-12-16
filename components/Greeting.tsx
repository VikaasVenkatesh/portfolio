"use client";

import { useEffect, useState } from "react";

const LANGS: Record<string, string> = {
  Hello: "en",
  Hola: "es",
  "Olá": "pt",
  Vanakkam: "ta-Latn",
  Namaskaram: "te-Latn",
};

/**
 * Cycles a greeting through the languages Vik speaks.
 * Auto-cycles only when the user has not asked for reduced motion;
 * clicking always advances it.
 */
export default function Greeting({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || paused) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => window.clearInterval(id);
  }, [paused, words.length]);

  const word = words[i];
  return (
    <button
      type="button"
      onClick={() => {
        setPaused(true);
        setI((n) => (n + 1) % words.length);
      }}
      className="inline-grid cursor-pointer place-items-center rounded-full border-2 border-mango/60 px-4 py-0.5 text-mango transition-colors hover:border-mango hover:bg-mango/10"
      aria-label={`Greeting: ${word}. Press to say hello in another language.`}
    >
      {/* Invisible longest word reserves the width so nothing shifts. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        Namaskaram!
      </span>
      <span
        key={word}
        lang={LANGS[word]}
        aria-hidden="true"
        className="greet-in col-start-1 row-start-1"
      >
        {word}!
      </span>
    </button>
  );
}
