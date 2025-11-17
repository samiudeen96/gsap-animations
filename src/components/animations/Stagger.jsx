"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const Stagger = () => {
  const box = useRef([]);
  const items = Array.from({ length: 8 });

  useGSAP(() => {
    gsap.to(box.current, {
      y: 250,
      rotation: 360,
      duration: 1,
      borderRadius: "100%",
      repeat: -1,
      yoyo: true,
      stagger: {
        amount: 1.5,
        grid: [2,1],
        axis: "y",
        ease: "circ.inOut",
        from: "edges"
      }
    });
  }, []);

  return (
    <div>
      <h2>Stagger</h2>
      <div className="flex justify-between">
        {items.map((_, i) => (
          <div key={i} ref={(el) => (box.current[i] = el)} className="box">
            {`Box ${i + 1}`}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stagger;
