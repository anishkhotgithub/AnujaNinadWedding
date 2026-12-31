import { Clock, MapPin, Navigation } from "lucide-react";
import { Gopuram } from "@/components/art/Gopuram";
import { TempleBorder } from "@/components/art/TempleBorder";
import { Thoranam } from "@/components/art/Thoranam";
import { ExternalButton, type ButtonVariant } from "@/components/ui/Button";
import { CalendarMenu } from "@/components/ui/CalendarMenu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding, type EventId } from "@/config/wedding";
import { googleCalendarUrl, icsPath } from "@/lib/calendar";
import { weddingDirectionsUrl } from "@/lib/maps";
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
      {event.followedBy && (
        <p className={`mt-1 pl-7.5 text-lead ${props.accentClass}`}>{event.followedBy}</p>
      )}
      <p className="mt-2 mb-6 flex items-start gap-2.5">
        <MapPin className={`mt-1 size-5 shrink-0 ${props.accentClass}`} aria-hidden="true" />
        <span>
          <span className="block font-medium">{event.place}</span>
          {event.address}
        </span>
      </p>

      <div className="mt-auto flex flex-col gap-3">
        <ExternalButton
          href={weddingDirectionsUrl()}
          variant={props.directionsVariant}
          label={`${copy.directions}: ${event.name}`}
        >
          <Navigation className="size-5 shrink-0" aria-hidden="true" />
          {copy.directions}
        </ExternalButton>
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

        <Reveal className="mx-auto mt-12 max-w-xl lg:mt-16">
          <WeddingCard />
        </Reveal>
      </div>
    </section>
  );
}
