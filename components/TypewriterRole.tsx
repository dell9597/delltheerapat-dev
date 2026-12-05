"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

export default function TypewriterRole({ role, available, lang }: {
  role: string; available: string; lang: Lang;
}) {
  const [text, setText] = useState(role);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const split = (phrase: string) => typeof Intl.Segmenter === "function"
      ? Array.from(new Intl.Segmenter(lang).segment(phrase), part => part.segment)
      : Array.from(phrase);
    const phrases = [split(role), split(available)];
    let timer: number;
    function start() {
      window.clearTimeout(timer);
      if (preference.matches) {
        setText(role + " · " + available);
        return;
      }
      let index = 0;
      let count = 0;
      let deleting = false;
      function tick() {
        const phrase = phrases[index];
        count += deleting ? -1 : 1;
        setText(phrase.slice(0, count).join(""));
        let delay = deleting ? 40 : 85;
        if (count === phrase.length) {
          deleting = true;
          delay = 1900;
        } else if (count === 0) {
          deleting = false;
          index = (index + 1) % phrases.length;
          delay = 250;
        }
        timer = window.setTimeout(tick, delay);
      }
      tick();
    }
    start();
    preference.addEventListener("change", start);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", start);
    };
  }, [role, available, lang]);

  return <p className="role">
    <span className="sr-only">{role} · {available}</span>
    <span aria-hidden="true">{text}<span className="caret"/></span>
  </p>;
}
