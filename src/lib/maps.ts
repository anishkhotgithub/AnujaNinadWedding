import { wedding, type EventId } from "@/config/wedding";

export function weddingDirectionsUrl(): string {
  return wedding.maps.weddingUrl || wedding.venue.fallbackDirectionsUrl;
}

/** Returns null when there is no confirmed map link, so the button is hidden. */
export function eventDirectionsUrl(id: EventId): string | null {
  if (id === "haldi") return wedding.maps.haldiUrl || null;
  return weddingDirectionsUrl();
}
