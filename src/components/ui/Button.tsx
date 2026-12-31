import type { ReactNode } from "react";

export type ButtonVariant = "brass" | "outline-light" | "outline-dark";

const base =
  "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 text-center font-body text-[1.0625rem] font-medium leading-tight transition-[transform,opacity] duration-300 ease-lamp active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  brass:
    "bg-gold-light text-silk-deep outline-1 -outline-offset-5 outline-gold-ink/50 hover:opacity-90",
  "outline-light":
    "border border-gold-light/80 text-gold-light hover:bg-gold-light/10",
  "outline-dark": "border border-gold-ink text-gold-ink hover:bg-gold-ink/5",
};

export function buttonClass(variant: ButtonVariant, extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`;
}

interface ExternalButtonProps {
  href: string;
  variant: ButtonVariant;
  className?: string;
  /** Spoken label, when the visible words need more context. */
  label?: string;
  children: ReactNode;
}

/** A link to another site, styled as a button. Opens in a new tab. */
export function ExternalButton({ href, variant, className, label, children }: ExternalButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={buttonClass(variant, className)}
    >
      {children}
    </a>
  );
}
