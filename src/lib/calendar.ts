import { wedding, type EventId, type WeddingEvent } from "@/config/wedding";

const CRLF = "\r\n";
/** Fixed so that every build produces identical files. */
const DTSTAMP = "20261231T000000Z";

export const eventIds: readonly EventId[] = ["wedding"];

export function isEventId(value: string): value is EventId {
  return eventIds.some((id) => id === value);
}

export function icsPath(id: EventId): string {
  return `/calendar/${id}.ics`;
}

function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Folds a content line so no physical line is longer than 75 bytes. */
function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;

  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) {
      parts.push(current);
      // Continuation lines start with one space, which counts towards the limit.
      current = ` ${char}`;
      bytes = 1 + size;
    } else {
      current += char;
      bytes += size;
    }
  }
  parts.push(current);
  return parts.join(CRLF);
}

/** The event text, with what follows it. */
function details(event: WeddingEvent): string {
  return event.followedBy ? `${event.description} ${event.followedBy}.` : event.description;
}

export function buildIcs(event: WeddingEvent): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ninaad and Anuja//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${event.startUtc}@ninad-anuja-wedding`,
    `DTSTAMP:${DTSTAMP}`,
    `DTSTART:${event.startUtc}`,
    `DTEND:${event.endUtc}`,
    `SUMMARY:${escapeText(event.calendarTitle)}`,
    `DESCRIPTION:${escapeText(details(event))}`,
    `LOCATION:${escapeText(event.calendarLocation)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(foldLine).join(CRLF) + CRLF;
}

export function googleCalendarUrl(id: EventId): string {
  const event = wedding.events[id];
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.calendarTitle,
    dates: `${event.startUtc}/${event.endUtc}`,
    details: details(event),
    location: event.calendarLocation,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
