"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const GsapText = () => {
  const headingRef = useRef(null);
//   const paraRef = useRef([]);

  useGSAP(() => {
    gsap.to(headingRef.current, {
      y: 0,
      opacity: 1,
      ease: "power1.inOut",
    });

    gsap.fromTo(".para",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        ease: "power1.inOut",
        delay: 1,
        stagger: 1
      }
    );
  }, []);

  return (
    <div>
      <h2 ref={headingRef} className="opacity-0 translate-y-10">
        GsapText
      </h2>
      <p className="mt-5 para" >
        Lorem ipsum" is a dummy or placeholder text used in graphic design,
        publishing, and web development to demonstrate the visual form of a
        document or typeface without relying on meaningful content.
      </p>

      <p className="mt-5 para" >
        It is a jumbled, pseudo-Latin text derived from a 15th-century text by
        Cicero, and its purpose is to allow designers to focus on the layout and
        visual elements rather than the actual text.
      </p>
    </div>
  );
};

export default GsapText;
