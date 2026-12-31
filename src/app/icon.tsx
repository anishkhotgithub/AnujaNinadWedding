import { monogramIcon } from "@/lib/brand-image";

export const contentType = "image/png";

const sizes = [48, 192, 512];

export function generateImageMetadata() {
  return sizes.map((size) => ({
    id: String(size),
    contentType,
    size: { width: size, height: size },
  }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
  return monogramIcon(Number(await id));
}
