"use client";

import { useEffect, useState } from "react";
import { Menu, X, Activity } from "lucide-react";
import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "glass border-b border-border-soft"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-text-primary"
        >
          <span className="relative flex h-2 w-2">
            <span className="status-dot absolute inline-flex h-2 w-2 rounded-full bg-success" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>

          HEMA{" "}
          <span className="text-text-secondary">{"//"}</span>{" "}
          <span className="text-gradient">AI LAB</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <div className="hidden lg:block">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" className="text-xs">
              <Activity className="h-3.5 w-3.5" />
              Resume
            </Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-text-primary lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="glass border-t border-border-soft px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm text-text-secondary hover:bg-white/5 hover:text-text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}

            {/* Mobile Resume Button */}
            <li className="mt-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block"
              >
                <Button
                  variant="secondary"
                  className="w-full text-xs"
                >
                  <Activity className="h-3.5 w-3.5" />
                  Resume
                </Button>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}