import { wedding, type EventId } from "@/config/wedding";
import { eventIds } from "@/lib/calendar";

export const MAX_BLESSING = 300;
export const MAX_GUESTS = 10;

export interface RsvpValues {
  name: string;
  attending: EventId[];
  guests: string;
  blessing: string;
}

export type RsvpErrors = Partial<Record<keyof RsvpValues, string>>;

export function validateRsvp(values: RsvpValues): RsvpErrors {
  const messages = wedding.copy.rsvp.errors;
  const errors: RsvpErrors = {};
  const guests = Number(values.guests);

  if (!values.name.trim()) errors.name = messages.name;
  if (values.attending.length === 0) errors.attending = messages.attending;
  if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) {
    errors.guests = messages.guests;
  }
  if (values.blessing.length > MAX_BLESSING) errors.blessing = messages.blessing;
  return errors;
}

export function whatsappUrl(number: string, values: RsvpValues): string {
  const events = eventIds
    .filter((id) => values.attending.includes(id))
    .map((id) => wedding.events[id].name)
    .join(", ");

  const lines = [
    `*${wedding.copy.rsvp.messageIntro}*`,
    "",
    `Name: ${values.name.trim()}`,
    `Attending: ${events}`,
    `Guests: ${Number(values.guests)}`,
  ];
  const blessing = values.blessing.trim();
  if (blessing) lines.push("", "Blessing:", blessing);

  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}
