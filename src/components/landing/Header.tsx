"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/shared/Button";

const NAV_ITEMS = [
  { label: "The Challenge", href: "#challenge" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Leaderboard", href: "/leaderboard" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-cream/80 backdrop-blur-md border-b border-charcoal/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-18 py-3 flex items-center justify-between">
        <Link href="/" className="py-2">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal/80 hover:text-forest transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/game">
            <Button size="md">Start Challenge</Button>
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-forest"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-charcoal/10 bg-cream px-5 py-4 flex flex-col gap-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal/80"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/game" onClick={() => setOpen(false)}>
            <Button size="md" className="w-full">
              Start Challenge
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
