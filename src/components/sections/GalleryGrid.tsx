"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { CouplePhoto } from "@/config/wedding";

const SWIPE = 48;
const control =
  "grid size-12 place-items-center rounded-full border border-gold bg-silk-deep text-gold-light";

interface GalleryGridProps {
  photos: CouplePhoto[];
  labels: { open: string; close: string; previous: string; next: string };
}

/** The native <dialog> keeps focus inside, closes on Escape and restores focus. */
export function GalleryGrid({ photos, labels }: GalleryGridProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  const show = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
  };

  const step = (by: number) => {
    setCurrent((index) => (index === null ? null : (index + by + photos.length) % photos.length));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const travelled = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(travelled) > SWIPE) step(travelled < 0 ? 1 : -1);
  };

  return (
    <>
      <ul className="mt-10 columns-2 gap-3 md:columns-3 md:gap-5">
        {photos.map((item, index) => (
          <li key={item.src} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => show(index)}
              aria-label={`${labels.open}: ${item.alt}`}
              className="block w-full border-2 border-gold p-1"
            >
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={photo?.alt}
        onClose={() => setCurrent(null)}
        onKeyDown={onKeyDown}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-silk-deep/95 p-0 text-ivory"
      >
        {photo && (
          <div className="flex h-full flex-col gap-3 p-[max(1rem,env(safe-area-inset-top))_1rem_max(1rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              aria-label={labels.close}
              onClick={() => dialogRef.current?.close()}
              className={`${control} self-end`}
            >
              <X className="size-6" aria-hidden="true" />
            </button>
            <div
              className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom"
              onPointerDown={(event) => {
                swipeStart.current = event.clientX;
              }}
              onPointerUp={onPointerUp}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
            >
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                draggable={false}
                className="object-contain"
              />
            </div>
            {photos.length > 1 && (
              <div className="flex justify-center gap-6">
                <button type="button" aria-label={labels.previous} onClick={() => step(-1)} className={control}>
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button type="button" aria-label={labels.next} onClick={() => step(1)} className={control}>
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
