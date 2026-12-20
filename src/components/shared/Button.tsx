import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-cream hover:bg-forest-dark active:scale-[0.98] shadow-[0_8px_24px_-8px_rgba(41,75,56,0.5)]",
  secondary: "bg-transparent text-forest border border-forest/30 hover:border-forest hover:bg-forest/5 active:scale-[0.98]",
  ghost: "bg-white/70 text-forest hover:bg-white active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-9 py-4 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", ...props },
  ref
) {
  return <button ref={ref} className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
});
