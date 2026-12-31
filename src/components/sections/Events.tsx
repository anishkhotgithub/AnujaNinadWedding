import { Clock, MapPin, Navigation } from "lucide-react";
import type { ReactNode } from "react";
import { Gopuram } from "@/components/art/Gopuram";
import { JasmineString } from "@/components/art/JasmineString";
import { Marigold } from "@/components/art/Marigold";
import { SeaWaves } from "@/components/art/SeaWaves";
import { TempleBorder } from "@/components/art/TempleBorder";
import { Thoranam } from "@/components/art/Thoranam";
import { ExternalButton, type ButtonVariant } from "@/components/ui/Button";
import { CalendarMenu } from "@/components/ui/CalendarMenu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding, type EventId } from "@/config/wedding";
import { googleCalendarUrl, icsPath } from "@/lib/calendar";
import { eventDirectionsUrl } from "@/lib/maps";
import { Countdown } from "./Countdown";

interface EventDetailsProps {
  id: EventId;
  titleClass: string;
  accentClass: string;
  directionsVariant: ButtonVariant;
  calendarVariant: ButtonVariant;
}

function EventDetails(props: EventDetailsProps) {
  const event = wedding.events[props.id];
  const copy = wedding.copy.events;
  const directions = eventDirectionsUrl(props.id);

  return (
    <div className="relative flex flex-1 flex-col">
      <h3 className={props.titleClass}>{event.name}</h3>
      <p className="mt-2 text-lead italic">{event.description}</p>

      <p className={`mt-5 font-display text-[1.5rem] leading-snug ${props.accentClass}`}>
        <span className="block">{event.day},</span> {event.date}
      </p>
      <p className="mt-3 flex items-start gap-2.5 font-medium">
        <Clock className={`mt-1 size-5 shrink-0 ${props.accentClass}`} aria-hidden="true" />
        {event.time}
      </p>
      <p className="mt-2 mb-6 flex items-start gap-2.5">
        <MapPin className={`mt-1 size-5 shrink-0 ${props.accentClass}`} aria-hidden="true" />
        <span>
          <span className="block font-medium">{event.place}</span>
          {event.address}
        </span>
      </p>

      <div className="mt-auto flex flex-col gap-3">
        {directions && (
          <ExternalButton
            href={directions}
            variant={props.directionsVariant}
            label={`${copy.directions}: ${event.name}`}
          >
            <Navigation className="size-5 shrink-0" aria-hidden="true" />
            {copy.directions}
          </ExternalButton>
        )}
        <CalendarMenu
          variant={props.calendarVariant}
          eventName={event.name}
          label={copy.addToCalendar}
          googleLabel={copy.googleCalendar}
          googleUrl={googleCalendarUrl(props.id)}
          icsLabel={copy.icsCalendar}
          icsUrl={icsPath(props.id)}
        />
      </div>
    </div>
  );
}

function HaldiCard() {
  return (
    <article className="relative flex h-full flex-col border-2 border-turmeric bg-[linear-gradient(180deg,#f8d98a,#fbeabd_38%,#fdf3d6)] px-6 pt-16 pb-7 text-ink">
      <div className="absolute inset-x-0 -top-7 flex justify-center" aria-hidden="true">
        {["size-9 mt-5", "size-11 mt-2.5 -ml-1.5", "size-15 -ml-2", "size-11 mt-2.5 -ml-2", "size-9 mt-5 -ml-1.5"].map(
          (size, index) => (
            <Marigold key={index} className={`shrink-0 ${size}`} />
          ),
        )}
      </div>
      <EventDetails
        id="haldi"
        titleClass="text-card text-gold-ink"
        accentClass="text-gold-ink"
        directionsVariant="outline-dark"
        calendarVariant="outline-dark"
      />
    </article>
  );
}

function WeddingCard() {
  return (
    <article className="on-dark relative flex h-full flex-col border-2 border-gold bg-[linear-gradient(180deg,#3f0a14,#6e1423_45%)] text-ivory outline-1 -outline-offset-10 outline-gold/60">
      <div className="relative h-52 overflow-clip md:h-44 lg:h-60" aria-hidden="true">
        <Thoranam className="absolute top-0 left-0" />
        <Gopuram className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2" />
        <Gopuram tone="outline" className="absolute bottom-0 left-[16%] h-[52%] -translate-x-1/2 opacity-70" />
        <Gopuram tone="outline" className="absolute right-[16%] bottom-0 h-[52%] translate-x-1/2 opacity-70" />
      </div>
      <TempleBorder fill="#b7352d" className="shrink-0" />
      <div className="flex flex-1 flex-col px-7 pt-3 pb-9 md:px-10">
        <EventDetails
          id="wedding"
          titleClass="text-heading text-gold-light"
          accentClass="text-gold-light"
          directionsVariant="brass"
          calendarVariant="outline-light"
        />
      </div>
    </article>
  );
}

function ReceptionCard() {
  return (
    <article className="on-dark relative flex h-full flex-col border-2 border-gold bg-leaf text-ivory">
      <div className="relative h-24 shrink-0 overflow-clip border-b-2 border-gold bg-[#0b3d42]" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 flex justify-around">
          {["h-8", "h-12", "h-9", "h-12", "h-8"].map((height, index) => (
            <JasmineString key={index} className={height} />
          ))}
        </div>
        <SeaWaves className="absolute inset-x-0 bottom-0 h-12" />
      </div>
      <div className="flex flex-1 flex-col px-6 pt-6 pb-7">
        <EventDetails
          id="reception"
          titleClass="text-card text-gold-light"
          accentClass="text-gold-light"
          directionsVariant="brass"
          calendarVariant="outline-light"
        />
      </div>
    </article>
  );
}

/** A length of garland that links one celebration to the next. */
function Link({ className }: { className: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <JasmineString className="mx-auto h-full" />
      <Marigold className="absolute top-1/2 left-1/2 size-9 -translate-1/2" />
    </div>
  );
}

/** The same garland laid sideways, for the three-column layout. */
function SideLink() {
  return (
    <div
      className="pointer-events-none absolute top-1/2 left-full hidden w-14 -translate-y-1/2 items-center justify-center lg:flex"
      aria-hidden="true"
    >
      <JasmineString className="h-14 shrink-0 rotate-90" />
      <Marigold className="absolute size-7" />
    </div>
  );
}

function EventItem({ className, children }: { className: string; children: ReactNode }) {
  return (
    // Lifts the card whose calendar menu is open above the cards after it.
    <li className={`relative has-[details[open]]:z-20 ${className}`}>{children}</li>
  );
}

export function Events() {
  return (
    <section
      id="events"
      aria-labelledby="events-title"
      className="relative scroll-mt-2 bg-ivory pb-[clamp(5rem,4rem+5vw,9rem)]"
    >
      <TempleBorder fill="#1f4d36" />
      <div className="shell pt-12 md:pt-20">
        <Countdown />

        <Reveal className="mt-20 text-center md:mt-28">
          <SectionHeading id="events-title" tone="light">
            {wedding.copy.events.heading}
          </SectionHeading>
        </Reveal>

        <ol className="mt-16 grid gap-y-24 md:grid-cols-2 md:gap-x-8 lg:mt-20 lg:grid-cols-[1fr_1.3fr_1fr] lg:items-center lg:gap-x-14">
          <EventItem className="md:order-2 lg:order-1">
            <Reveal className="h-full">
              <HaldiCard />
            </Reveal>
            <Link className="absolute top-full left-1/2 h-24 w-8 -translate-x-1/2 md:hidden" />
            <SideLink />
          </EventItem>
          <EventItem className="md:order-1 md:col-span-2 lg:order-2 lg:col-span-1">
            <Reveal className="h-full">
              <WeddingCard />
            </Reveal>
            <Link className="absolute top-full left-1/2 h-24 w-8 -translate-x-1/2 md:left-1/4 lg:hidden" />
            <Link className="absolute top-full left-3/4 hidden h-24 w-8 -translate-x-1/2 md:block lg:hidden" />
            <SideLink />
          </EventItem>
          <EventItem className="md:order-3">
            <Reveal className="h-full">
              <ReceptionCard />
            </Reveal>
          </EventItem>
        </ol>
      </div>
    </section>
  );
}
