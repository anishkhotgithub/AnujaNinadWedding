import { CalendarHeart, MapPin } from "lucide-react";
import { BananaTree } from "@/components/art/BananaTree";
import { Kolam } from "@/components/art/Kolam";
import { Kuthuvilakku } from "@/components/art/Kuthuvilakku";
import { Thoranam } from "@/components/art/Thoranam";
import { buttonClass, ExternalButton } from "@/components/ui/Button";
import { Petals } from "@/components/ui/Petals";
import { wedding } from "@/config/wedding";
import { weddingDirectionsUrl } from "@/lib/maps";

const lamp =
  "pointer-events-none absolute bottom-3 h-28 w-auto md:h-[min(34svh,19rem)] short:h-32";

export function Hero() {
  const { hero } = wedding.copy;
  const { groom, bride } = wedding.couple;

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-svh flex-col overflow-clip bg-[radial-gradient(ellipse_at_50%_46%,#8a2430_0%,#6e1423_42%,#3f0a14_100%)] text-ivory"
    >
      <Kolam
        animated
        className="absolute top-[47%] left-1/2 -z-10 aspect-square w-[min(132vw,96svh)] -translate-1/2 text-gold opacity-45 md:w-[min(92vw,100svh)] short:w-[min(80vw,125svh)]"
      />
      <Thoranam className="absolute top-0 left-0" />

      <BananaTree className="absolute bottom-0 -left-[8%] hidden h-[min(48%,27rem)] md:block lg:-left-[4%] lg:h-[56%] xl:-left-[2%] xl:h-[min(74%,46rem)] 2xl:left-[3%] short:hidden" />
      <BananaTree className="absolute -right-[8%] bottom-0 hidden h-[min(48%,27rem)] -scale-x-100 md:block lg:-right-[4%] lg:h-[56%] xl:-right-[2%] xl:h-[min(74%,46rem)] 2xl:right-[3%] short:hidden" />

      <div className="shell relative flex flex-1 flex-col items-center justify-center pt-26 pb-32 text-center md:pb-24 short:pt-22 short:pb-6">
        <p className="text-lead italic">{hero.before}</p>
        <h1
          id="hero-title"
          tabIndex={-1}
          className="mt-2 text-names leading-[1.02] text-gold-light md:mt-4 md:leading-none md:whitespace-nowrap short:text-[3.5rem] short:whitespace-nowrap"
        >
          <span className="block sm:inline short:inline">{groom}</span>{" "}
          <span className="block text-[0.62em] leading-[0.9] text-gold sm:inline sm:text-[0.8em] short:inline short:text-[0.8em]">
            &amp;
          </span>{" "}
          <span className="block sm:inline short:inline">{bride}</span>
        </h1>
        <p className="mt-2 text-lead italic md:mt-5">{hero.after}</p>
        <p className="mt-2 text-lead font-medium text-gold-light md:mt-3">{hero.dateLine}</p>

        <div className="mt-5 flex w-full max-w-md justify-center gap-3 max-[22rem]:gap-2 max-[22rem]:[&_svg]:hidden md:mt-9 short:mt-4">
          <a href="#events" className={buttonClass("brass", "flex-1 whitespace-nowrap px-2")}>
            <CalendarHeart className="size-5 shrink-0" aria-hidden="true" />
            {hero.eventsButton}
          </a>
          <ExternalButton
            href={weddingDirectionsUrl()}
            variant="outline-light"
            className="flex-1 bg-silk-deep/40 px-2 whitespace-nowrap"
          >
            <MapPin className="size-5 shrink-0" aria-hidden="true" />
            {hero.directionsButton}
          </ExternalButton>
        </div>
      </div>

      <Kuthuvilakku className={`${lamp} left-[7%] md:left-[21%] lg:left-[18%] xl:left-[22%] short:left-[5%]`} />
      <Kuthuvilakku className={`${lamp} right-[7%] md:right-[21%] lg:right-[18%] xl:right-[22%] short:right-[5%]`} />
      <Petals />
    </section>
  );
}
