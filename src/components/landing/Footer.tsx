import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/shared/Button";
import { LeafShape } from "@/components/shared/Botanical";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cream border-t border-charcoal/10 pt-20 pb-10">
      <LeafShape className="pointer-events-none absolute -left-8 -bottom-10 w-32 opacity-20" color="#294B38" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center gap-6 pb-16 border-b border-charcoal/10">
          <h3 className="font-serif text-3xl sm:text-4xl text-forest-dark text-balance max-w-lg">
            Ready to find your balance?
          </h3>
          <Link href="/game">
            <Button size="lg">Start the Challenge</Button>
          </Link>
        </div>

        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Logo />
          <div className="flex items-center gap-8 text-sm text-charcoal/60">
            <Link href="/leaderboard" className="hover:text-forest transition-colors">
              Leaderboard
            </Link>
            <a href="https://wiselife.in" className="hover:text-forest transition-colors">
              wiselife.in
            </a>
          </div>
          <p className="text-xs text-charcoal/50">
            © 2027 WiseLife. All poses performed at your own risk.
          </p>
        </div>
      </div>
    </footer>
  );
}
