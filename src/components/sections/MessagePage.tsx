import type { ReactNode } from "react";
import { Kuthuvilakku, KuthuvilakkuDefs } from "@/components/art/Kuthuvilakku";
import { Sprite } from "@/components/art/Sprite";
import { Thoranam } from "@/components/art/Thoranam";

interface MessagePageProps {
  title: string;
  text: string;
  lit: boolean;
  children: ReactNode;
}

/** Shared layout for the not-found and error pages. */
export function MessagePage({ title, text, lit, children }: MessagePageProps) {
  return (
    <main className="on-dark relative flex min-h-svh flex-col items-center justify-center overflow-clip bg-[radial-gradient(ellipse_at_50%_40%,#6e1423,#3f0a14)] px-5 pt-28 pb-12 text-center text-ivory">
      <Sprite>
        <KuthuvilakkuDefs />
      </Sprite>
      <Thoranam className="absolute top-0 left-0" />
      <Kuthuvilakku lit={lit} className="h-56" />
      <h1 className="mt-8 text-heading text-gold-light">{title}</h1>
      <p className="mt-3 max-w-md text-lead">{text}</p>
      <div className="mt-8">{children}</div>
    </main>
  );
}
