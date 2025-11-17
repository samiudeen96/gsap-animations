"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function GsapFromTo() {
  const boxFromTo = useRef(null);
  const boxFromToYoyo = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      boxFromTo.current,
      { x: 0, borderRadius: "0%" },
      { x: 250, duration: 2, borderRadius: "100%", ease: "power1.out" }
    );
    gsap.fromTo(
      boxFromToYoyo.current,
      {
        x: 0,
        rotation: 0,
        borderRadius: "0%"
      },
      {
        x: 250,
        repeat: -1,
        yoyo: true,
        duration: 2,
        rotation: 360,
        borderRadius: "100%",
        ease: "power1.inOut",
      }
    );
  }, []);

  return (
    <>
      <div>
        <h2>Gsap.to</h2>
        <div
          ref={boxFromTo}
          className="w-32 h-32 bg-blue-500 flex justify-center items-center"
        >
          Box
        </div>
      </div>

      <div>
        <h2>Gsap.to yoyo</h2>
        <div
          ref={boxFromToYoyo}
          className="w-32 h-32 bg-blue-500 flex justify-center items-center"
        >
          Box Yoyo
        </div>
      </div>
    </>
  );
}
