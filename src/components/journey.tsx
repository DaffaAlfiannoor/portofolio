"use client";

import { useState } from "react";
import { ArrowUpRight, Award, ExternalLink, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { journeyData } from "@/data/portfolio";
import type { Certificate } from "@/data/portfolio";

export function Journey() {
  const [openDialog, setOpenDialog] = useState(false);
  const [activeCertificates, setActiveCertificates] = useState<Certificate[]>([]);
  const [activeTitle, setActiveTitle] = useState("");

  const handleOpenCertificates = (certificates: Certificate[], title: string) => {
    setActiveCertificates(certificates);
    setActiveTitle(title);
    setOpenDialog(true);
  };

  return (
    <section id="experience" className="bg-bg py-20 sm:py-24 md:py-32">
      <div className="section-container">
        <div className="section-heading">
          <Reveal>
            <div>
              <p className="section-kicker">The path so far</p>
              <h2 className="section-title">{journeyData.title}</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-subtitle max-w-md md:mb-1">{journeyData.subtitle}</p>
          </Reveal>
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <div className="relative border-l border-navy/20 pl-7 sm:pl-9">
              <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-4 border-bg bg-teal" />
              <p className="text-xs font-semibold tracking-[0.12em] text-teal">EDUCATION</p>
              <p className="mt-6 text-sm font-semibold text-teal">{journeyData.education.period}</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-navy">{journeyData.education.title}</h3>
              <p className="mt-1 text-base text-text">{journeyData.education.organization}</p>
              <p className="mt-6 max-w-sm text-sm leading-6 text-text/80">
                Building the fundamentals for a career where statistical thinking meets useful software.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative border-l border-navy/20 pl-7 sm:pl-9">
              <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-4 border-bg bg-teal" />
              <p className="text-xs font-semibold tracking-[0.12em] text-teal">PROFESSIONAL EXPERIENCE</p>
              <RevealStagger className="mt-6 space-y-10">
                {journeyData.experience.map((exp) => (
                  <RevealItem key={exp.period}>
                    <Card className="elevated-card rounded-2xl border border-navy/10 bg-card py-0 hover:border-teal/35">
                      <CardContent className="p-6 sm:p-7">
                        <span className="text-sm font-bold text-teal">{exp.period}</span>
                        <h3 className="mt-2 text-xl font-bold tracking-tight text-navy">{exp.title}</h3>
                        <p className="mt-1 text-sm font-medium text-text">{exp.organization}</p>
                        {exp.description && <p className="mt-5 text-sm leading-7 text-text">{exp.description}</p>}
                        {exp.certificates && exp.certificates.length > 0 && (
                          <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => handleOpenCertificates(exp.certificates!, exp.title)}
                            className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-teal transition-colors hover:text-navy"
                          >
                            <Award className="h-4 w-4" />
                            View certificate
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </button>
                        )}
                      </CardContent>
                    </Card>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>
          </Reveal>
        </div>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg font-bold text-navy">
              <Award className="h-5 w-5 text-teal" />
              Certificates
            </DialogTitle>
            <DialogDescription>
              Certificates earned from <span className="font-semibold text-navy">{activeTitle}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 flex flex-col gap-3">
            {activeCertificates.map((cert, index) => (
              <div key={index} className="group flex items-center gap-4 rounded-xl border border-navy/10 bg-bg p-4 transition-colors hover:border-teal/40">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy">{cert.name}</p>
                  <p className="mt-0.5 text-xs text-muted">PDF document</p>
                </div>
                <div className="flex items-center gap-1">
                  <a href={cert.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.name}`} className="flex h-10 w-10 items-center justify-center rounded-lg text-text transition-colors hover:bg-teal/10 hover:text-teal">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a href={cert.url} download aria-label={`Download ${cert.name}`} className="flex h-10 w-10 items-center justify-center rounded-lg text-text transition-colors hover:bg-teal/10 hover:text-teal">
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
