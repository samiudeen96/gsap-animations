"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function GsapTo() {
  const box = useRef(null);
  const boxYoyo = useRef(null);

  useGSAP(() => {
    gsap.to(box.current, { x: 250, duration: 2, ease: "power1.out" });
    gsap.to(boxYoyo.current, {
      x: 250,
      repeat: -1,
      yoyo: true,
      duration: 2,
      rotation: 360,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <>
      <div>
        <h2>Gsap.to</h2>
        <div
          ref={box}
          className="w-32 h-32 bg-blue-500 flex justify-center items-center"
        >
          Box
        </div>
      </div>

      <div>
        <h2>Gsap.to yoyo</h2>
        <div
          ref={boxYoyo}
          className="w-32 h-32 bg-blue-500 flex justify-center items-center"
        >
          Box Yoyo
        </div>
      </div>
    </>
  );
}
