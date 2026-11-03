"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import { skillsData } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="bg-bg py-20 sm:py-24 md:py-32">
      <div className="section-container">
        <div className="section-heading">
          <Reveal>
            <div>
              <p className="section-kicker">The toolkit</p>
              <h2 className="section-title">Technical Expertise</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-subtitle max-w-md md:mb-1">
              A specialized toolkit for extracting insights and building intelligent models.
            </p>
          </Reveal>
        </div>

        <RevealStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillsData.map((skill) => {
            const Icon = skill.icon;
            return (
              <RevealItem key={skill.title}>
                <Card className="elevated-card group h-full rounded-2xl border border-navy/10 bg-card py-0 hover:border-teal/40">
                  <CardContent className="flex h-full flex-col items-start p-6 sm:p-7">
                    <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold tracking-tight text-navy">
                      {skill.title}
                    </h3>
                    <p className="text-sm leading-6 text-text">{skill.description}</p>
                  </CardContent>
                </Card>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
