import { wedding } from "@/config/wedding";

export function weddingDirectionsUrl(): string {
  return wedding.maps.weddingUrl || wedding.venue.fallbackDirectionsUrl;
}
