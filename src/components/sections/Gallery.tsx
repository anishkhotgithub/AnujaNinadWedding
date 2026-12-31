import { TempleBorder } from "@/components/art/TempleBorder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { GalleryGrid } from "./GalleryGrid";

export function Gallery() {
  const photos = wedding.media.couplePhotos;
  if (photos.length === 0) return null;
  const { gallery } = wedding.copy;

  return (
    <section aria-labelledby="gallery-title" className="on-dark relative bg-leaf text-ivory">
      <TempleBorder fill="#fbf5e6" />
      <div className="shell section-space">
        <SectionHeading id="gallery-title" tone="dark" className="text-center">
          {gallery.heading}
        </SectionHeading>
        <GalleryGrid
          photos={photos}
          labels={{
            open: gallery.open,
            close: gallery.close,
            previous: gallery.previous,
            next: gallery.next,
          }}
        />
      </div>
    </section>
  );
}
