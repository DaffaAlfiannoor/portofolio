"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import { projectsData } from "@/data/portfolio";

export function Projects() {
  return (
    <section id="work" className="bg-card py-20 sm:py-24 md:py-32">
      <div className="section-container">
        <div className="section-heading">
          <Reveal>
            <div>
              <p className="section-kicker">Selected work</p>
              <h2 className="section-title">{projectsData.title}</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-subtitle max-w-md md:mb-1">{projectsData.subtitle}</p>
          </Reveal>
        </div>

        <RevealStagger className="grid gap-6 lg:grid-cols-2">
          {projectsData.projects.map((project, index) => {
            const isExternal = project.href?.startsWith("http") ?? false;
            const projectHref = project.href || "#contact";
            const isFeatured = index === 0;

            return (
              <RevealItem key={project.title} className={isFeatured ? "lg:col-span-2" : ""}>
                <Card
                  className={`elevated-card group h-full overflow-hidden rounded-2xl border border-navy/10 bg-bg py-0 hover:border-teal/35 ${
                    isFeatured ? "lg:grid lg:grid-cols-[1.08fr_0.92fr]" : "flex"
                  }`}
                >
                  <div className={`relative overflow-hidden bg-[#e5e2e1] ${isFeatured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[380px]" : "aspect-[16/9]"}`}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      sizes={isFeatured ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 46vw"}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent opacity-70" />
                    {isFeatured && (
                      <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur-sm">
                        Featured project
                      </span>
                    )}
                  </div>

                  <CardContent className={`flex flex-1 flex-col p-6 sm:p-8 ${isFeatured ? "lg:justify-center lg:p-10" : ""}`}>
                    <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-teal">{isFeatured ? "Health intelligence" : "Case study"}</p>
                    <h3 className={`${isFeatured ? "text-2xl sm:text-3xl" : "text-xl"} font-bold leading-tight tracking-[-0.03em] text-navy`}>
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-text sm:text-base">{project.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="rounded-full bg-tag/70 px-2.5 py-1 text-[11px] font-semibold text-navy-dark"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Link
                      href={projectHref}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group/link mt-7 inline-flex min-h-10 w-fit items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-navy"
                    >
                      View Case Study
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </Link>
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
