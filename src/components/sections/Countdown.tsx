import { templeArch } from "@/components/art/geometry";
import { wedding } from "@/config/wedding";
import { CountdownClock } from "./CountdownClock";

function Frame() {
  return (
    <svg
      viewBox="0 0 120 150"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={templeArch(2, 118, 2, 58, 148)} fill="#6e1423" stroke="#c8963e" strokeWidth="3" />
      <path d={templeArch(8, 112, 12, 60, 142)} fill="none" stroke="#e9c46a" strokeWidth="1" opacity=".7" />
      <path d="M60 22C56 27 55 32 60 37C65 32 64 27 60 22Z" fill="#e9c46a" />
      <path d="M48 37Q60 48 72 37Z" fill="#c8963e" stroke="#e9c46a" />
    </svg>
  );
}

export function Countdown() {
  const { countdown } = wedding.copy;
  return (
    <CountdownClock
      targetIso={wedding.date.muhuratIso}
      endIso={wedding.date.celebrationsEndIso}
      heading={countdown.heading}
      units={countdown.units}
      during={countdown.during}
      after={countdown.after}
      frame={<Frame />}
    />
  );
}
