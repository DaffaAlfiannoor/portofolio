"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import { heroData } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal/5 blur-3xl" />
      <div className="section-container relative max-w-4xl">
        <div>
          <motion.div
            className="mb-7 flex items-center gap-3 text-sm font-semibold text-teal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="h-px w-8 bg-teal" />
            Building useful intelligence from messy data
          </motion.div>

          <motion.h1
            className="max-w-4xl text-[clamp(2.8rem,6vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.07em] text-navy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {heroData.name.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="mt-8 max-w-xl text-xl font-semibold leading-snug text-teal sm:text-2xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {heroData.role}
          </motion.p>

          <motion.p
            className="mt-5 max-w-xl text-base leading-7 text-text sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {heroData.description}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href={heroData.cta.href}
              className="group inline-flex min-h-12 items-center justify-center rounded-lg bg-navy px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark"
            >
              {heroData.cta.label}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="/CV_Muhammad_Daffa_Alfiannoor.pdf"
              download
              className="group inline-flex min-h-12 items-center justify-center rounded-lg border border-navy/25 bg-transparent px-6 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              <Download className="mr-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
