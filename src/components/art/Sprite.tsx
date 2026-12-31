import type { ReactNode } from "react";

/** Sized to nothing, not display:none, which would switch off its gradients. */
export function Sprite({ children }: { children: ReactNode }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>{children}</defs>
    </svg>
  );
}
