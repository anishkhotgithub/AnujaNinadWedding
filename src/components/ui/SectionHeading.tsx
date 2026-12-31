import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  tone: "light" | "dark";
  className?: string;
  children: ReactNode;
}

/** `tone` describes the background the heading sits on. */
export function SectionHeading({ id, tone, className = "", children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={`text-heading ${tone === "dark" ? "text-gold-light" : "text-silk"} ${className}`}
    >
      {children}
    </h2>
  );
}
