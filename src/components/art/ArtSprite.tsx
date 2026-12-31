import { BananaTreeDefs } from "./BananaTree";
import { CoconutPalmDefs } from "./CoconutPalm";
import { GarlandHalfDefs } from "./GarlandHalf";
import { GopuramDefs } from "./Gopuram";
import { KoliBoatDefs } from "./KoliBoat";
import { KuthuvilakkuDefs } from "./Kuthuvilakku";
import { MarigoldDefs } from "./Marigold";
import { Sprite } from "./Sprite";
import { TempleDoorDefs } from "./TempleDoor";

/**
 * Every illustration used more than once is drawn here and then referenced with
 * <use>, which keeps the page several times lighter.
 */
export function ArtSprite() {
  return (
    <Sprite>
      <GopuramDefs tone="solid" />
      <GopuramDefs tone="outline" />
      <TempleDoorDefs />
      <BananaTreeDefs />
      <CoconutPalmDefs />
      <KoliBoatDefs />
      <GarlandHalfDefs />
      <KuthuvilakkuDefs />
      <MarigoldDefs />
    </Sprite>
  );
}
