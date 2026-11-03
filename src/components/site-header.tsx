"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { navLinks } from "@/data/portfolio";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-50 border-b border-navy/10">
      <div className="section-container flex h-[4.5rem] items-center justify-between">
        <Link href="/" className="flex min-h-11 items-center" aria-label="Muhammad Daffa Alfiannoor home">
          <Image src="/logo.svg" alt="aL. Logo" width={50} height={30} priority />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-3 text-sm font-medium text-text transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:w-0 after:bg-teal after:transition-all hover:text-navy hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="#contact"
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-navy px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark"
          >
            Contact Me
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="h-11 w-11 md:hidden"
              />
            }
          >
            <Menu className="h-6 w-6 text-navy" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(88vw,340px)] border-border bg-card">
            <div className="mt-8 flex flex-col gap-3">
              {navLinks.map((link) => (
                <SheetClose
                  key={link.href}
                  render={
                    <Link
                      href={link.href}
                      className="flex min-h-12 items-center rounded-lg px-3 text-lg font-medium text-navy transition-colors hover:bg-soft hover:text-teal"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              ))}
              <SheetClose
                render={
                  <Link
                    href="#contact"
                    className="mt-4 inline-flex min-h-12 items-center justify-center rounded-lg bg-navy px-4 text-base font-semibold text-white transition-colors hover:bg-navy-dark"
                  />
                }
              >
                Contact Me
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
