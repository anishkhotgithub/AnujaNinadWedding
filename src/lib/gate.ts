import { useSyncExternalStore } from "react";

export type GateState = "closed" | "opening" | "open";

const STORAGE_KEY = "invitation-opened";
const listeners = new Set<() => void>();

function read(): GateState {
  const value = document.documentElement.dataset.gate;
  return value === "open" || value === "opening" ? value : "closed";
}

function write(state: GateState) {
  document.documentElement.dataset.gate = state;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The gate's state lives on <html>, so CSS and components share one source. */
export function useGateState(): GateState {
  return useSyncExternalStore(subscribe, read, () => "closed");
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const GATE_OPEN_EVENT = "invitation:open";

/** Call straight from the tap, so music is allowed to start. */
export function openGate() {
  if (read() !== "closed") return;
  window.dispatchEvent(new Event(GATE_OPEN_EVENT));
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Storage can be blocked in private or in-app browsers. The gate still opens.
  }
  write("opening");
  window.setTimeout(
    () => write("open"),
    prefersReducedMotion() ? 500 : 2200,
  );
}
