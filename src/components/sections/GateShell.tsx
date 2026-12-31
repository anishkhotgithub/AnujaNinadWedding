"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { openGate, useGateState } from "@/lib/gate";

/** Keeps the page behind the closed doors out of reach, and plays the opening. */
export function GateShell({ label, children }: { label: string; children: ReactNode }) {
  const state = useGateState();
  const wasOpening = useRef(false);

  useEffect(() => {
    const page = document.getElementById("page");
    if (page) page.inert = state !== "open";
    if (state === "opening") wasOpening.current = true;
    if (state === "open" && wasOpening.current) {
      document.getElementById("hero-title")?.focus({ preventScroll: true });
    }
    // The guest may have tapped the button before the page was ready.
    if (state === "closed" && document.documentElement.dataset.gateTap) openGate();
  }, [state]);

  if (state === "open") return null;

  return (
    <div
      id="gate"
      data-phase={state}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`on-dark fixed inset-0 z-50 h-svh overscroll-contain ${
        state === "closed" ? "overflow-x-clip overflow-y-auto" : "overflow-clip"
      }`}
    >
      {children}
    </div>
  );
}

export function GateButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      data-gate-button=""
      onClick={openGate}
      className={buttonClass("brass", "min-h-13 px-7 text-lg shadow-[0_6px_18px_rgb(0_0_0/0.35)]")}
    >
      {children}
    </button>
  );
}
