import clsx from "clsx";

export function LeafShape({ className, color = "#A8B99A" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 200" fill="none" className={className} aria-hidden>
      <path
        d="M60 4C92 40 112 90 100 140C90 182 60 196 60 196C60 196 30 182 20 140C8 90 28 40 60 4Z"
        fill={color}
      />
      <path d="M60 10V190" stroke="#294B38" strokeOpacity="0.25" strokeWidth="1.5" />
    </svg>
  );
}

export function BlobShape({ className, color = "#E9E2D5" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden>
      <path
        fill={color}
        d="M420.5,312.5Q400,375,340,410Q280,445,210,432Q140,419,95,365.5Q50,312,56,241.5Q62,171,116,122.5Q170,74,246,70Q322,66,373,118.5Q424,171,427.5,241.5Q431,312,420.5,312.5Z"
      />
    </svg>
  );
}

export function ArchShape({ className, color = "#A8B99A" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden>
      <path d="M0 260V110C0 49.2 44.8 0 100 0C155.2 0 200 49.2 200 110V260H0Z" fill={color} />
    </svg>
  );
}

export function FloatingBotanicals({ className }: { className?: string }) {
  return (
    <div className={clsx("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <LeafShape
        className="absolute -left-6 top-16 w-16 opacity-70 animate-float-slow"
        color="#A8B99A"
      />
      <LeafShape
        className="absolute right-4 top-40 w-10 rotate-[35deg] opacity-60 animate-float"
        color="#77866A"
      />
      <BlobShape className="absolute -right-24 -top-24 w-80 opacity-40" color="#E9E2D5" />
      <LeafShape
        className="absolute left-1/4 bottom-10 w-8 -rotate-12 opacity-50 animate-float"
        color="#294B38"
      />
    </div>
  );
}

export function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 my-2" aria-hidden>
      <span className="h-px w-8 bg-olive/40" />
      <LeafShape className="w-3" color="#77866A" />
      <span className="h-px w-8 bg-olive/40" />
    </div>
  );
}
