"use client";

import Link from "next/link";
import { Award, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import { certificatesData } from "@/data/portfolio";

export function Certificates() {
  return (
    <section id="certificates" className="border-y border-navy/10 bg-card py-20 sm:py-24 md:py-32">
      <div className="section-container">
        <div className="section-heading">
          <Reveal>
            <div>
              <p className="section-kicker">Continuous learning</p>
              <h2 className="section-title">{certificatesData.title}</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-subtitle max-w-md md:mb-1">{certificatesData.subtitle}</p>
          </Reveal>
        </div>

        <RevealStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {certificatesData.certificates.map((cert) => (
            <RevealItem key={cert.name}>
              <Link
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-2xl"
              >
                <Card className="elevated-card flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-bg py-0 hover:border-teal/35">
                  <div className="relative overflow-hidden border-b border-navy/10 bg-soft px-5 pb-5 pt-6">
                    <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full border border-teal/20" />
                    <div className="absolute -bottom-10 -left-6 h-28 w-28 rotate-45 border border-navy/10" />
                    <div className="relative flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                        <Award className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary" className="rounded-full bg-tag/80 px-2.5 py-1 text-[10px] font-semibold text-navy-dark">
                        {cert.issuer}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="flex flex-1 flex-col p-5">
                    <h3 className="text-sm font-bold leading-5 text-navy transition-colors group-hover:text-teal">
                      {cert.name}
                    </h3>
                    <span className="mt-auto flex items-center gap-1.5 pt-5 text-xs font-semibold text-teal">
                      <ExternalLink className="h-3.5 w-3.5" />
                      View certificate
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
