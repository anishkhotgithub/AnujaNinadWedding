"use client";

import { CalendarPlus } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { buttonClass, type ButtonVariant } from "./Button";

interface CalendarMenuProps {
  variant: ButtonVariant;
  eventName: string;
  label: string;
  googleLabel: string;
  googleUrl: string;
  icsLabel: string;
  icsUrl: string;
}

/**
 * Built on <details>, so it opens and closes even before scripts load. Scripts
 * add Escape, arrow keys and closing on an outside tap.
 */
export function CalendarMenu(props: CalendarMenuProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const menu = ref.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDetailsElement>) => {
    const menu = ref.current;
    if (!menu) return;
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    menu.open = true;
    const links = Array.from(menu.querySelectorAll("a"));
    const current = links.findIndex((link) => link === document.activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = current === -1 ? (step === 1 ? 0 : links.length - 1) : current + step;
    links[(next + links.length) % links.length]?.focus();
  };

  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  const itemClass =
    "flex min-h-12 items-center px-4 text-ink hover:bg-gold/15 focus-visible:-outline-offset-3";

  return (
    <details ref={ref} className="group relative" onKeyDown={onKeyDown}>
      <summary
        className={buttonClass(
          props.variant,
          "w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden",
        )}
        aria-label={`${props.label}: ${props.eventName}`}
      >
        <CalendarPlus className="size-5 shrink-0" aria-hidden="true" />
        {props.label}
      </summary>
      <ul className="absolute inset-x-0 top-full z-20 mt-2 min-w-60 divide-y divide-gold/30 border border-gold bg-ivory text-left shadow-[0_10px_24px_rgb(46_26_20/0.25)]">
        <li>
          <a
            href={props.googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={itemClass}
            onClick={close}
          >
            {props.googleLabel}
          </a>
        </li>
        <li>
          <a href={props.icsUrl} className={itemClass} onClick={close}>
            {props.icsLabel}
          </a>
        </li>
      </ul>
    </details>
  );
}
