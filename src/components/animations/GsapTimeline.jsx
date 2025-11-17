"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const GsapTimeline = () => {
  const box = useRef(null);
  const timeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    yoyo: true,
  });

  useGSAP(() => {
    timeline.to(box.current, {
      x: "250",
      rotation: 360,
      borderRadius: "100%",
      duration: 2,
      ease: "back.inOut",
    });

    timeline.to(box.current, {
      y: 250,
      scale: 1,
      rotation: 360,
      borderRadius: "8px",
      duration: 2,
      ease: "back.inOut",
    });

    timeline.to(box.current, {
      x: "500",
      scale: 1,
      rotation: 360,
      borderRadius: "8px",
      duration: 2,
      ease: "back.inOut",
    });
  });

  return (
    <div className="mt-12 w-[100vw-32px] bg-amber-200">
      <div>
        <h2>Timeline</h2>
        <div ref={box} className="box"></div>
      </div>
    </div>
  );
};

export default GsapTimeline;
