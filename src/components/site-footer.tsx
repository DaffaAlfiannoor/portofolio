"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { footerData } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="bg-navy py-8 text-white">
      <div className="section-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-white px-2 py-1">
            <Image src="/logo.svg" alt="aL. Logo" width={40} height={24} />
          </div>
          <span className="text-sm text-white/60">{footerData.copyright}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {footerData.links.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <Link
                key={link.label}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group inline-flex min-h-10 items-center gap-1 text-sm font-medium text-white/75 transition-colors hover:text-teal-bright"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
