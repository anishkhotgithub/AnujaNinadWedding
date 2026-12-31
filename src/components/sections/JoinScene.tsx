"use client";

import { m, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

interface JoinSceneProps {
  temple: ReactNode;
  shore: ReactNode;
  garlandLeft: ReactNode;
  garlandRight: ReactNode;
  knot: ReactNode;
  portrait: ReactNode;
}

/**
 * Brings the two halves together as the visitor scrolls. The scroll position is
 * passed to CSS as --apart (1 = apart, 0 = joined), so the direction of travel
 * can differ between phones and wide screens.
 */
export function JoinScene(props: JoinSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "center 0.62"],
  });
  const apart = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const style = { "--apart": apart } as MotionStyle;

  return (
    <m.div ref={ref} className="join-scene" style={style}>
      <div className="join-temple">{props.temple}</div>
      <div className="join-shore">{props.shore}</div>
      <div className="join-portrait">{props.portrait}</div>
      <div className="join-garland">
        <div className="join-garland-left">{props.garlandLeft}</div>
        <div className="join-garland-right">{props.garlandRight}</div>
        <div className="join-knot">{props.knot}</div>
      </div>
    </m.div>
  );
}
