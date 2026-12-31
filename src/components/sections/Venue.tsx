import { MapPin, Navigation, TrainFront } from "lucide-react";
import { FishingNet } from "@/components/art/FishingNet";
import { Gopuram } from "@/components/art/Gopuram";
import { TempleBorder } from "@/components/art/TempleBorder";
import { ExternalButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { weddingDirectionsUrl } from "@/lib/maps";
import { CopyAddress } from "./CopyAddress";
import { VenueMap } from "./VenueMap";

export function Venue() {
  const { venue } = wedding;
  const showMap = wedding.features.venueMap;

  return (
    <section
      aria-labelledby="venue-title"
      className="on-dark relative isolate overflow-clip bg-silk text-ivory"
    >
      <TempleBorder fill="#fbf5e6" />
      <FishingNet className="absolute inset-0 -z-10 text-gold-light opacity-[0.07]" />

      <div
        className={
          showMap
            ? "shell section-space grid gap-10 md:grid-cols-2 md:items-center md:gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20"
            : "shell section-space flex flex-col items-center"
        }
      >
        <Reveal>
          <SectionHeading id="venue-title" tone="dark">
            {venue.heading}
          </SectionHeading>
          <address className="mt-6 flex items-start gap-3 text-lead not-italic">
            <MapPin className="mt-1.5 size-6 shrink-0 text-gold-light" aria-hidden="true" />
            <span id="venue-address" className="text-balance select-all">
              {venue.fullAddress}
            </span>
          </address>
          <p className="mt-4 flex items-start gap-3">
            <TrainFront className="mt-1 size-6 shrink-0 text-gold-light" aria-hidden="true" />
            {venue.travelNote}
          </p>
          <div className="mt-8 flex flex-col gap-3 xs:flex-row md:flex-col lg:flex-row">
            <ExternalButton href={weddingDirectionsUrl()} variant="brass">
              <Navigation className="size-5 shrink-0" aria-hidden="true" />
              {venue.directionsLabel}
            </ExternalButton>
            <CopyAddress
              address={venue.fullAddress}
              label={venue.copyLabel}
              copiedLabel={venue.copiedLabel}
              failedLabel={venue.copyFailedLabel}
            />
          </div>
        </Reveal>

        {showMap && (
          <Reveal delay={0.1}>
            <div className="border-2 border-gold bg-silk-deep p-2.5 outline-1 outline-offset-6 outline-gold/60">
              <div className="relative h-80 overflow-clip border border-gold/70 sm:h-96 lg:h-[29rem]">
                {/* Seen while the map loads, or if it cannot. */}
                <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 p-6 text-center">
                  <Gopuram tone="outline" className="h-36" />
                  <p className="max-w-64">{venue.mapLoadingNote}</p>
                </div>
                <VenueMap src={venue.mapEmbedUrl} title={venue.mapTitle} />
                <noscript>
                  <iframe
                    src={venue.mapEmbedUrl}
                    title={venue.mapTitle}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </noscript>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
