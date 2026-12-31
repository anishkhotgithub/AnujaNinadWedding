import { CoconutPalm } from "@/components/art/CoconutPalm";
import { CouplePortrait } from "@/components/art/CouplePortrait";
import { FishingNet } from "@/components/art/FishingNet";
import { GarlandHalf } from "@/components/art/GarlandHalf";
import { templeArch } from "@/components/art/geometry";
import { Gopuram } from "@/components/art/Gopuram";
import { KoliBoat } from "@/components/art/KoliBoat";
import { Kuthuvilakku } from "@/components/art/Kuthuvilakku";
import { LotusKnot } from "@/components/art/LotusKnot";
import { SeaWaves } from "@/components/art/SeaWaves";
import { TempleBorder } from "@/components/art/TempleBorder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { JoinScene } from "./JoinScene";

function TempleSide() {
  return (
    <div className="relative h-full w-full overflow-clip bg-[linear-gradient(180deg,#2a0610,#6e1423_62%,#9c3a2c)]">
      <Gopuram className="absolute top-[7%] left-1/2 h-[92%] -translate-x-1/2 md:top-auto md:bottom-0 md:left-[8%] md:h-[88%] md:translate-x-0 lg:left-[16%]" />
      <Kuthuvilakku className="absolute bottom-[4%] left-[5%] h-[52%] md:hidden" />
      <Kuthuvilakku className="absolute right-[5%] bottom-[4%] h-[52%] md:right-[26%] md:h-[44%] lg:right-[31%]" />
    </div>
  );
}

function ShoreSide() {
  return (
    <div className="relative h-full w-full overflow-clip bg-[linear-gradient(180deg,#0b3d42,#0f5c63_45%,#c98a4b_110%)]">
      <FishingNet className="absolute inset-0 text-gold-light opacity-15" />
      <CoconutPalm className="absolute -right-6 bottom-[12%] h-[96%] md:-right-2 md:bottom-[8%] md:h-[84%] lg:right-[3%]" />
      <CoconutPalm className="absolute bottom-[12%] -left-10 h-[78%] -scale-x-100 md:hidden" />
      <KoliBoat className="boat-rock absolute bottom-[8%] left-1/2 h-[56%] -translate-x-1/2 md:left-auto md:right-[15%] md:h-[52%] md:translate-x-0 lg:right-[19%]" />
      <SeaWaves animated className="absolute inset-x-0 bottom-0 h-[24%]" />
    </div>
  );
}

function Portrait() {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 320 430" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d={templeArch(6, 314, 6, 170, 428)} fill="#fbf5e6" stroke="#c8963e" strokeWidth="5" />
        <path d={templeArch(18, 302, 24, 172, 428)} fill="none" stroke="#6e1423" strokeWidth="1.6" />
      </svg>
      <CouplePortrait className="absolute inset-x-0 bottom-[1%] mx-auto h-[86%]" />
    </div>
  );
}

export function TwoTraditions() {
  const { traditions } = wedding.copy;
  const { groom, bride, groomLine, brideLine, brideGrandparentLine, groomVillage, brideVillage } =
    wedding.couple;

  return (
    <section aria-labelledby="traditions-title" className="relative overflow-clip bg-ivory">
      <TempleBorder fill="#3f0a14" />
      <div className="shell pt-12 pb-10 text-center md:pt-20 md:pb-14">
        <Reveal>
          <SectionHeading id="traditions-title" tone="light">
            {traditions.heading}
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-2xl text-lead">{traditions.text}</p>
        </Reveal>
      </div>

      <JoinScene
        temple={<TempleSide />}
        shore={<ShoreSide />}
        portrait={<Portrait />}
        garlandLeft={<GarlandHalf className="block w-full" />}
        garlandRight={<GarlandHalf className="block w-full -scale-x-100" />}
        knot={<LotusKnot className="w-full" />}
      />

      <div className="shell section-space grid gap-10 text-center md:grid-cols-2 md:gap-0 md:text-left">
        <Reveal className="md:border-r-2 md:border-gold/50 md:pr-12 md:text-right">
          <p className="text-lead text-pretty">
            <span className="mb-1 block font-display text-card text-silk">{groom},</span> {groomLine}
          </p>
          {groomVillage && (
            <p className="mt-2">
              {traditions.villageLabel}: {groomVillage}
            </p>
          )}
        </Reveal>
        <Reveal className="md:pl-12" delay={0.12}>
          <p className="text-lead text-pretty">
            <span className="mb-1 block font-display text-card text-sea">{bride},</span> {brideLine}
          </p>
          {brideGrandparentLine && (
            <p className="mt-2 text-ink/85 italic">{brideGrandparentLine}</p>
          )}
          {brideVillage && (
            <p className="mt-2">
              {traditions.villageLabel}: {brideVillage}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
