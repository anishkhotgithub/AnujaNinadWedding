import { templeArch } from "@/components/art/geometry";
import { JasmineString } from "@/components/art/JasmineString";
import { Kolam } from "@/components/art/Kolam";
import { TempleBorder } from "@/components/art/TempleBorder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { ScratchCard } from "./ScratchCard";

const strands = ["h-40", "h-28", "h-20", "h-14"];

function Muhurat() {
  const { date } = wedding;
  return (
    <div className="relative grid aspect-[320/420] w-full place-items-center">
      <svg viewBox="0 0 320 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d={templeArch(4, 316, 4, 178, 416)} fill="#fbf5e6" stroke="#c8963e" strokeWidth="5" />
        <path d={templeArch(16, 304, 24, 180, 404)} fill="none" stroke="#6e1423" strokeWidth="1.6" />
      </svg>
      <div className="relative px-8 pt-[18%] text-center text-ink">
        <p className="text-lg font-medium">{date.long}</p>
        <p className="my-2 font-display text-[clamp(3rem,15vw,4.25rem)] leading-none whitespace-nowrap text-silk">
          {date.muhuratTime}
        </p>
        <p className="text-lg text-gold-ink italic">{wedding.copy.scratch.caption}</p>
      </div>
    </div>
  );
}

export function ScratchReveal() {
  const { scratch } = wedding.copy;

  return (
    <section
      aria-labelledby="muhurat-title"
      className="on-dark relative isolate overflow-clip bg-leaf text-ivory"
    >
      <TempleBorder fill="#fbf5e6" />
      <Kolam className="absolute top-1/2 left-0 -z-10 h-[120%] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-15" />

      {/* Jasmine curtains, longest at the edges */}
      <div className="absolute top-7 left-1 -z-10 flex max-sm:scale-75 max-sm:origin-top-left" aria-hidden="true">
        {strands.map((height) => (
          <JasmineString key={height} className={height} />
        ))}
      </div>
      <div className="absolute top-7 right-1 -z-10 flex flex-row-reverse max-sm:scale-75 max-sm:origin-top-right" aria-hidden="true">
        {strands.map((height) => (
          <JasmineString key={height} className={height} />
        ))}
      </div>

      <div className="shell section-space grid items-center gap-8 pt-28 md:grid-cols-[1fr_auto] md:gap-14 md:pt-20 lg:gap-24">
        <Reveal className="text-center md:text-left lg:pl-20">
          <SectionHeading id="muhurat-title" tone="dark">
            {scratch.heading}
          </SectionHeading>
          {wedding.features.scratchCard && (
            <p className="mx-auto mt-4 max-w-md text-lead md:mx-0">{scratch.hint}</p>
          )}
        </Reveal>

        <div className="mx-auto w-[min(72vw,20rem)] md:mr-6 lg:mr-20">
          {wedding.features.scratchCard ? (
            <ScratchCard revealLabel={scratch.revealButton} message={scratch.revealedMessage}>
              <Muhurat />
            </ScratchCard>
          ) : (
            <Muhurat />
          )}
        </div>
      </div>
    </section>
  );
}
