"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { aboutData } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="border-y border-navy/10 bg-card py-20 sm:py-24 md:py-32">
      <div className="section-container grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div>
            <p className="section-kicker">A practical point of view</p>
            <h2 className="section-title max-w-xs">{aboutData.title}</h2>
            <span className="accent-rule" />
            <ArrowUpRight className="mt-10 hidden h-7 w-7 text-teal md:block" />
          </div>
        </Reveal>

        <div className="max-w-2xl">
          {aboutData.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <p className={`${i > 0 ? "mt-6" : ""} text-base leading-8 text-text sm:text-lg`}>
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
