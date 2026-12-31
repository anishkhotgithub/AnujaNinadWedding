import { ArtSprite } from "@/components/art/ArtSprite";
import { Blessings } from "@/components/sections/Blessings";
import { Events } from "@/components/sections/Events";
import { FamilyList } from "@/components/sections/FamilyList";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Gate } from "@/components/sections/Gate";
import { Hero } from "@/components/sections/Hero";
import { ScratchReveal } from "@/components/sections/ScratchReveal";
import { TwoTraditions } from "@/components/sections/TwoTraditions";
import { Venue } from "@/components/sections/Venue";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { buttonClass } from "@/components/ui/Button";
import { wedding } from "@/config/wedding";

const withoutScripts =
  "#gate{display:none!important}.join-scene{--apart:0!important}";

export default function InvitationPage() {
  const { copy, media, features } = wedding;

  return (
    <MotionRoot>
      <noscript>
        <style>{withoutScripts}</style>
      </noscript>
      <ArtSprite />
      <Gate />
      <div id="page">
        <a
          href="#content"
          className={buttonClass(
            "brass",
            "absolute! top-3 left-3 z-40 -translate-y-24 focus:translate-y-0",
          )}
        >
          {copy.skipLink}
        </a>
        <main id="content" tabIndex={-1}>
          <Hero />
          <TwoTraditions />
          <ScratchReveal />
          <Events />
          <Venue />
          <Blessings />
          {features.familyList && <FamilyList />}
          <Gallery />
        </main>
        <Footer />
        {media.musicSrc && (
          <MusicPlayer
            src={media.musicSrc}
            playLabel={copy.music.play}
            pauseLabel={copy.music.pause}
          />
        )}
      </div>
    </MotionRoot>
  );
}
