"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const GsapFrom = () => {
  const boxFrom = useRef(null);
  const boxFromYoyo = useRef(null);

  useGSAP(() => {
    gsap.from(boxFrom.current, {
      x: 250,
      duration: 2,
      //   repeat: -1,
      ease: "power3.out",
    });

    gsap.from(boxFromYoyo.current, {
      x: 250,
      repeat: -1,
      duration: 2,
      rotate: 360,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="mt-12">
      <div>
        <h2>Gsap.from</h2>
        <div ref={boxFrom} className="box"></div>
      </div>

      <div>
        <h2>Gsap.from + yoyo</h2>
        <div ref={boxFromYoyo} className="box"></div>
      </div>
    </div>
  );
};

export default GsapFrom;
