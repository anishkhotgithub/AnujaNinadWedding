import { TempleBorder } from "@/components/art/TempleBorder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { LampRow } from "./LampRow";
import { RsvpForm } from "./RsvpForm";

export function Blessings() {
  const { blessings, rsvp } = wedding.copy;
  const { whatsappNumber } = wedding.contact;

  return (
    <section aria-labelledby="blessings-title" className="relative overflow-clip bg-ivory">
      <TempleBorder fill="#6e1423" />
      <div className="shell section-space">
        <Reveal className="text-center">
          <SectionHeading id="blessings-title" tone="light">
            {blessings.heading}
          </SectionHeading>
          <p className="mt-3 text-lead">{blessings.text}</p>
        </Reveal>

        <LampRow
          lampLabel={blessings.lampLabel}
          litStatus={blessings.litStatus}
          allLit={blessings.allLit}
        />

        {whatsappNumber && (
          <Reveal className="mx-auto mt-16 max-w-2xl border-t-2 border-gold/60 pt-12">
            <h3 className="text-card text-silk">{rsvp.heading}</h3>
            <p className="mt-2">{rsvp.note}</p>
            <RsvpForm number={whatsappNumber} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
