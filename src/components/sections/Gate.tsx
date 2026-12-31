import { BananaTree } from "@/components/art/BananaTree";
import { BrassSeal } from "@/components/art/BrassSeal";
import { templeArch } from "@/components/art/geometry";
import { Gopuram } from "@/components/art/Gopuram";
import { Kuthuvilakku } from "@/components/art/Kuthuvilakku";
import { TempleDoor } from "@/components/art/TempleDoor";
import { TemplePillar } from "@/components/art/TemplePillar";
import { Thoranam } from "@/components/art/Thoranam";
import { wedding } from "@/config/wedding";
import { GateButton, GateShell } from "./GateShell";

const wall =
  "relative overflow-clip bg-[linear-gradient(180deg,#53101d,#3f0a14_70%)]";
const pillar = "absolute inset-y-0 w-(--pillar)";
const lamp =
  "gate-copy pointer-events-none absolute bottom-3 h-[min(25svh,13rem)] w-auto sm:h-[min(38svh,22rem)]";

const name =
  "gate-copy font-display text-[clamp(2.75rem,7.6svh,4.5rem)] leading-none short:text-4xl";

/** Arched panel across both doors that carries the names. */
function Plaque() {
  return (
    <svg
      viewBox="0 0 200 300"
      preserveAspectRatio="none"
      className="gate-copy absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <path
        d={templeArch(2, 198, 2, 66, 298)}
        fill="#3f0a14"
        stroke="#e9c46a"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={templeArch(8, 192, 11, 68, 292)}
        fill="none"
        stroke="#c8963e"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Gate() {
  const { gate } = wedding.copy;
  const { couple, date } = wedding;

  return (
    <GateShell label={gate.label}>
      <div className="gate-light pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_62%,#fff3c9_0%,rgb(233_196_106/0.75)_28%,rgb(183_53_45/0.25)_62%,transparent_85%)]" />

      <div className="gate-facade relative">
        {/* Dusk sky, tower and garland over the doorway */}
        <div className="relative col-span-3 overflow-clip bg-[linear-gradient(180deg,#2a0610_0%,#5a1020_52%,#9c3a2c_100%)]">
          <Gopuram
            tone="outline"
            className="absolute bottom-9 left-1/2 h-[calc(100%-2.75rem)] -translate-x-1/2 short:hidden"
          />
          <Gopuram
            tone="outline"
            className="absolute bottom-9 left-[14%] hidden h-[52%] -translate-x-1/2 opacity-60 md:block short:hidden"
          />
          <Gopuram
            tone="outline"
            className="absolute right-[14%] bottom-9 hidden h-[52%] translate-x-1/2 opacity-60 md:block short:hidden"
          />
          <p className="absolute inset-x-0 bottom-0 grid h-10 place-items-center border-y-2 border-gold bg-silk-deep font-display text-[1.0625rem] text-gold-light sm:text-xl">
            {gate.blessing}
          </p>
        </div>

        {/* Left wall */}
        <div className={wall}>
          <BananaTree className="absolute right-[calc(var(--pillar)+5rem)] bottom-0 hidden h-[92%] lg:block" />
          <div className={`${pillar} right-0`}>
            <TemplePillar />
          </div>
        </div>

        {/* The doorway. Nothing behind the doors, so the page shows through. */}
        <div className="relative perspective-[1400px]">
          <div className="absolute inset-0 flex transform-3d">
            <div className="gate-door gate-door-left h-full w-1/2 origin-left">
              <TempleDoor className="h-full w-full" />
            </div>
            <div className="gate-door gate-door-right h-full w-1/2 origin-right">
              <TempleDoor className="h-full w-full -scale-x-100" />
            </div>
          </div>

          <div className="relative flex h-full flex-col items-center justify-center gap-4 px-4 pt-4 pb-6 text-center text-gold-light sm:gap-6 short:gap-2 short:py-2">
            <div className="relative flex w-[min(68%,19rem)] flex-col items-center px-3 pt-[clamp(2.25rem,7svh,4.5rem)] pb-5 sm:w-[min(74%,24rem)] sm:pb-7 short:w-[27rem] short:px-6 short:pt-6 short:pb-3">
              <Plaque />
              <p className="gate-copy relative text-lg italic sm:text-xl short:leading-tight">
                {gate.intro}
              </p>
              <p className="sr-only">{couple.names}</p>
              <div
                aria-hidden="true"
                className="relative mt-1 flex flex-col items-center gap-1.5 short:grid short:w-full short:grid-cols-[1fr_auto_1fr] short:gap-3"
              >
                <span className={`${name} short:justify-self-end`}>{couple.groom}</span>
                <span className="gate-seal relative block">
                  <span className="gate-seal-glow absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgb(255_231_160/0.95),rgb(233_196_106/0.4)_48%,transparent_70%)]" />
                  <BrassSeal
                    monogram={couple.monogram}
                    className="relative size-[clamp(5rem,14svh,8rem)] short:size-20"
                  />
                </span>
                <span className={`${name} short:justify-self-start`}>{couple.bride}</span>
              </div>
              <p className="gate-copy relative mt-2 text-xl font-medium sm:mt-3 sm:text-2xl short:mt-0 short:text-lg">
                {date.short}
              </p>
            </div>
            <div className="gate-copy">
              <GateButton>{gate.button}</GateButton>
            </div>
          </div>
        </div>

        {/* Right wall */}
        <div className={wall}>
          <BananaTree className="absolute bottom-0 left-[calc(var(--pillar)+5rem)] hidden h-[92%] -scale-x-100 lg:block" />
          <div className={`${pillar} left-0`}>
            <TemplePillar />
          </div>
        </div>

        <Kuthuvilakku className={`${lamp} left-2 sm:left-[calc((100%-var(--door-w))/2-var(--pillar)-3.5rem)]`} />
        <Kuthuvilakku className={`${lamp} right-2 sm:right-[calc((100%-var(--door-w))/2-var(--pillar)-3.5rem)]`} />
        <Thoranam className="pointer-events-none absolute left-0 top-0" />
      </div>
    </GateShell>
  );
}
