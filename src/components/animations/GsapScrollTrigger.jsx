"use client";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const GsapScrollTrigger = () => {
  const scrollRef = useRef(null);
  const tl = gsap.timeline();

  useGSAP(() => {
    const boxes = gsap.utils.toArray(scrollRef.current.children);

    // boxes.forEach((box) => {
    //   gsap.to(box, {
    //     x: 150,
    //     y: -200,
    //     rotation: 360,
    //     borderRadius: "100%",
    //     scale: 1.5,
    //     scrollTrigger: {
    //       trigger: box,
    //       start: "bottom bottom",
    //       end: "top 20%",
    //       scrub: true,
    //     },
    //     ease: "power1.inOut",
    //   });
    // });

    // boxes.forEach((box) => {
    tl.to(".box", {
      y: 500,
      rotation: 360,
      borderRadius: "100%",
      scale: 1.5,
      scrollTrigger: {
        trigger: ".box",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      ease: "power1.inOut",
    });
    // });
  }, {scope: scrollRef});

  // const GsapScrollTrigger = gsap.utils.

  return (
    <div className="min-h-dvh">
      <p>
        Lorem ipsum" is a dummy or placeholder text used in graphic design,
        publishing, and web development to demonstrate the visual form of a
        document or typeface without relying on meaningful content. It is a
        jumbled, pseudo-Latin text derived from a 15th-century text by Cicero,
        and its purpose is to allow designers to focus on the layout and visual
        elements rather than the actual text.{" "}
      </p>

      <p>
        Lorem ipsum" is a dummy or placeholder text used in graphic design,
        publishing, and web development to demonstrate the visual form of a
        document or typeface without relying on meaningful content. It is a
        jumbled, pseudo-Latin text derived from a 15th-century text by Cicero,
        and its purpose is to allow designers to focus on the layout and visual
        elements rather than the actual text.{" "}
      </p>

      <p>
        Lorem ipsum" is a dummy or placeholder text used in graphic design,
        publishing, and web development to demonstrate the visual form of a
        document or typeface without relying on meaningful content. It is a
        jumbled, pseudo-Latin text derived from a 15th-century text by Cicero,
        and its purpose is to allow designers to focus on the layout and visual
        elements rather than the actual text.{" "}
      </p>

      <div className="w-full h-[70vh] flex justify-center items-center flex-col bg-red">
        <p>Scroll down to see the content.</p>
      </div>

      {/* <div className="w-full h-screen" ref={scrollRef}>
        <div className="box"></div>
        <div className="box1"></div>
      </div> */}

      <div className="">
        <div
          ref={scrollRef}
          className="box absolute inset-0"
        ></div>
      </div>
    </div>
  );
};

export default GsapScrollTrigger;
