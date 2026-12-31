import { CoconutPalm } from "@/components/art/CoconutPalm";
import { Gopuram } from "@/components/art/Gopuram";
import { KoliBoat } from "@/components/art/KoliBoat";
import { SeaWaves } from "@/components/art/SeaWaves";
import { TempleBorder } from "@/components/art/TempleBorder";
import { wedding } from "@/config/wedding";

export function Footer() {
  const { couple, date, copy } = wedding;
  // Matches the section above it, which changes when the gallery is shown.
  const above = wedding.media.couplePhotos.length > 0 ? "#1f4d36" : "#fbf5e6";

  return (
    <footer className="on-dark relative overflow-clip bg-silk-deep text-ivory">
      <TempleBorder fill={above} />
      <div className="shell pt-14 pb-12 text-center">
        <p className="font-display text-3xl text-gold">{couple.monogram}</p>
        <p className="mt-3 font-display text-heading leading-tight text-gold-light">{couple.names}</p>
        <p className="mt-2 text-lead">{date.short}</p>
        <p className="mt-6 text-lead text-pretty italic">{copy.footer.closing}</p>
      </div>

      {/* Temple town on the left, Koli shore on the right, one horizon */}
      <div className="relative h-44 sm:h-56 lg:h-72" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 w-1/2">
          <Gopuram className="absolute right-[12%] bottom-0 h-full" />
          <Gopuram tone="outline" className="absolute right-[52%] bottom-0 h-[68%] opacity-80" />
          <Gopuram tone="outline" className="absolute right-[84%] bottom-0 h-[46%] opacity-60 max-md:hidden" />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2">
          <CoconutPalm className="absolute right-[2%] bottom-[14%] h-[86%] max-sm:-right-6" />
          <KoliBoat className="boat-rock absolute bottom-[10%] left-[14%] h-[60%] lg:left-[22%]" />
        </div>
        <SeaWaves
          animated
          className="absolute right-0 bottom-0 left-[46%] h-[30%] [mask-image:linear-gradient(90deg,transparent,#000_16%)]"
        />
      </div>
      <div className="h-[env(safe-area-inset-bottom)] bg-silk-deep" />
    </footer>
  );
}
