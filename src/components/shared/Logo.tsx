import clsx from "clsx";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <span
      className={clsx(
        "font-serif text-xl tracking-wide select-none",
        dark ? "text-cream" : "text-forest",
        className
      )}
    >
      Wise<span className="italic font-medium">Life</span>
    </span>
  );
}
