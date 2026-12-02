"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { PROCESS_STEPS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Process() {
  const trackRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const deck = deckRef.current;
    if (!track || !deck) return;

    const cards = Array.from(
      deck.querySelectorAll<HTMLElement>(".process-step-card")
    );

    let rafId = 0;
    const updateOnScroll = () => {
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const containRange = Math.max(1, rect.height - vh);
      const containProgress = Math.min(1, Math.max(0, -rect.top / containRange));

      if (window.innerWidth < 1024) {
        const stackStepY = 22;
        const travelDistance = Math.max(540, vh * 0.75);

        cards.forEach((card, index) => {
          if (index === 0) {
            card.style.transform = "translate3d(0, 0, 0)";
            return;
          }

          const startProgress = (index - 1) / 6;
          const endProgress = index / 6;
          const cardProgress = Math.min(
            1,
            Math.max(
              0,
              (containProgress - startProgress) / (endProgress - startProgress)
            )
          );

          const stackedY = index * stackStepY;
          const offsetY = stackedY + (1 - cardProgress) * travelDistance;
          card.style.transform = `translate3d(0, ${offsetY}px, 0)`;
        });
        return;
      }

      cards.forEach((card, index) => {
        if (index === 0) {
          card.style.transform = "translate3d(0, 0, 0)";
          return;
        }
        const endProgress = index / 6;
        const cardProgress = Math.min(
          1,
          Math.max(0, containProgress / endProgress)
        );
        const offsetX = (1 - cardProgress) * index * 233;
        card.style.transform = `translate3d(${offsetX}px, 0, 0)`;
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateOnScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="process-scroll-track relative w-full h-[2800px] lg:h-[2600px] bg-black"
    >
      <div className="sticky top-0 w-full h-screen bg-black overflow-hidden flex flex-col justify-center">
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/Rectangle_grad_ellipse_orange_black.svg"
            alt=""
            fill
            className="object-cover object-bottom"
            priority
          />
        </div>

        <div className="w-full max-w-[1440px] mx-auto relative z-10 pt-[28px] lg:pt-[80px] pb-[24px] lg:pb-[90px]">
          <Reveal className="px-6 lg:pl-[71px] mb-[28px] sm:mb-[36px] lg:mb-[88px]">
            <div className="flex items-center gap-[12px] mb-[10px] lg:mb-[12px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
              <span className="text-[#fe5a00] text-[16px] leading-[20px] tracking-[0.32px] font-normal capitalize">
                Design Process
              </span>
            </div>

            <h2 className="capitalize font-bold text-[34px] sm:text-[46px] lg:text-[60px] leading-[1.15] lg:leading-[71px] tracking-[-2px] lg:tracking-[-3px] text-white lg:whitespace-nowrap">
              How Ideas Become{" "}
              <span className="font-serif-italic italic font-normal text-white">
                Experiences.
              </span>
            </h2>
          </Reveal>

          <div className="px-6 lg:pl-[71px] lg:pr-12 pb-6 overflow-visible">
            <div
              ref={deckRef}
              className="relative w-full max-w-[400px] sm:max-w-[440px] h-[527px] sm:h-[547px] mx-auto lg:mx-0 lg:max-w-none lg:h-auto lg:flex lg:items-center lg:w-max"
            >
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.step}
                  style={{
                    zIndex: index + 1,
                    transform:
                      index > 0
                        ? `translate3d(${index * 233}px, 0, 0)`
                        : "translate3d(0, 0, 0)",
                    willChange: "transform",
                  }}
                  className={`group process-step-card absolute top-0 left-0 w-full h-[395px] sm:h-[415px] lg:relative lg:top-auto lg:left-auto lg:shrink-0 lg:w-[368px] lg:h-[390px] rounded-[25px] bg-white pt-[40px] sm:pt-[46px] lg:pt-[48px] pl-[36px] sm:pl-[42px] lg:pl-[43px] pr-[30px] lg:pr-[36px] pb-[32px] flex flex-col justify-start overflow-hidden ${
                    index > 0
                      ? "shadow-[0_-16px_36px_rgba(0,0,0,0.14)] lg:-ml-[213px] lg:shadow-[-24px_0_48px_rgba(0,0,0,0.12)]"
                      : ""
                  }`}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(215.22deg, rgb(255, 255, 255) 12.14%, rgb(255, 255, 255) 56.07%, rgb(255, 150, 92) 100%)",
                    }}
                  />

                  <div className="relative z-10 h-[62px] sm:h-[66px] flex items-center shrink-0">
                    <Image
                      src={step.icon}
                      alt={step.title}
                      width={step.iconSize}
                      height={step.iconSize}
                    />
                  </div>

                  <div className="relative z-10 mt-[32px] sm:mt-[36px]">
                    <div className="inline-flex items-center justify-center h-[28px] w-[77px] rounded-[25px] bg-[#e1e0e2]/30 text-[14px] leading-[1.4] text-[#3a3939] font-normal mb-[14px]">
                      {step.step}
                    </div>

                    <h3 className="font-medium text-[32px] sm:text-[36px] leading-[1.2] tracking-[-1px] text-black mb-[14px] lg:mb-[15px] whitespace-nowrap">
                      {step.title}
                    </h3>

                    <p className="font-normal text-[18px] sm:text-[20px] leading-[1.35] text-[#1a1a1a] max-w-[310px] sm:max-w-[340px] lg:max-w-[268px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
