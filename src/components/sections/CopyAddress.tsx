"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";

type CopyState = "idle" | "copied" | "failed";

/** For browsers and in-app views without the clipboard API. */
function legacyCopy(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

interface CopyAddressProps {
  address: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
}

export function CopyAddress({ address, label, copiedLabel, failedLabel }: CopyAddressProps) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), state === "copied" ? 2500 : 6000);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setState("copied");
    } catch {
      setState(legacyCopy(address) ? "copied" : "failed");
    }
  };

  const Icon = state === "copied" ? Check : Copy;

  return (
    <div>
      <button
        type="button"
        onClick={copy}
        className={buttonClass("outline-light", "w-full min-w-44")}
      >
        <Icon className="size-5 shrink-0" aria-hidden="true" />
        {state === "copied" ? copiedLabel : label}
      </button>
      <p role="status" className={state === "failed" ? "mt-2 text-gold-light" : "sr-only"}>
        {state === "copied" && copiedLabel}
        {state === "failed" && failedLabel}
      </p>
    </div>
  );
}
