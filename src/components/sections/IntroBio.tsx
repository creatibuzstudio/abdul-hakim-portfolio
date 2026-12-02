"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { STATS, SHOWCASE_STRIP } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

const N = SHOWCASE_STRIP.length;
const LOOP_SLIDES = [...SHOWCASE_STRIP, ...SHOWCASE_STRIP, ...SHOWCASE_STRIP];

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;

    const rawDigits = match[1];
    const padLength =
      rawDigits.length > 1 && rawDigits.startsWith("0") ? rawDigits.length : 0;
    const target = parseInt(rawDigits, 10);
    const suffix = match[2] || "";
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);

          const duration = 1400;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.round(eased * target);
            const formatted = padLength
              ? String(current).padStart(padLength, "0")
              : String(current);
            setDisplayValue(`${formatted}${suffix}`);
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };

          rafId = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [value]);

  return <span ref={ref}>{displayValue}</span>;
}

export default function IntroBio() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(N);
  const [isAnimating, setIsAnimating] = useState(true);
  const [stepPx, setStepPx] = useState(256);

  const measureStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = track.querySelectorAll<HTMLElement>("[data-showcase-slide]");
    if (slides.length >= 2) {
      const diff = slides[1].offsetLeft - slides[0].offsetLeft;
      if (diff > 0) setStepPx(diff);
    }
  }, []);

  useEffect(() => {
    measureStep();
    window.addEventListener("resize", measureStep, { passive: true });
    return () => window.removeEventListener("resize", measureStep);
  }, [measureStep]);

  const scrollStrip = useCallback((dir: "left" | "right") => {
    setIsAnimating(true);
    setActiveIndex((prev) => {
      let base = prev;
      if (base >= N * 2) base -= N;
      if (base < N) base += N;
      return dir === "right" ? base + 1 : base - 1;
    });
  }, []);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (activeIndex >= N * 2) {
      setIsAnimating(false);
      setActiveIndex((prev) => prev - N);
    } else if (activeIndex < N) {
      setIsAnimating(false);
      setActiveIndex((prev) => prev + N);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (!isPausedRef.current) {
        scrollStrip("right");
      }
    }, 2500);

    return () => window.clearInterval(timer);
  }, [scrollStrip]);

  const logicalIndex = ((activeIndex % N) + N) % N;

  return (
    <section id="about" className="relative bg-[#0c0e12] ">
      <div className="bg-[#121212] w-full pt-[67px] pb-[90px] lg:min-h-[716px] overflow-hidden">
        <div className="max-w-[1162px] mx-auto px-6 lg:px-0">
          <Reveal direction="up">
            <div className="flex items-center justify-center lg:justify-start gap-[12px] mb-[35px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
              <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
                UI UX Designer
              </span>
            </div>
          </Reveal>

          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-[44px]">
            <Reveal
              direction="left"
              delay={100}
              className="w-full max-w-[360px] sm:max-w-[300px] lg:w-[254px] shrink-0"
            >
              <div className="group relative w-full aspect-[254/296] lg:h-[296px] rounded-[5px] overflow-hidden">
                <Image
                  src="/images/portrait.png"
                  alt="Abdul Hakim"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 360px, 254px"
                />
              </div>
            </Reveal>

            <div className="flex-1 flex flex-col pt-[5px] w-full min-w-0">
              <Reveal direction="up" delay={140}>
                <h2 className="text-center lg:text-left mx-auto lg:mx-0 font-semibold text-[32px] sm:text-[48px] xl:text-[60px] leading-[1.16] xl:leading-[70px] tracking-[-1.2px] text-white mb-[26px] max-w-[859px]">
                  <span className="lg:block">
                    I&apos;m a Product Designer crafting{" "}
                  </span>
                  <span>
                    Meaningful{" "}
                    <span className="font-serif-italic italic font-normal text-[#fe5a00]">
                      Digital Experiences.
                    </span>
                  </span>
                </h2>
              </Reveal>

              <Reveal direction="up" delay={220}>
                <p className="text-center lg:text-left mx-auto lg:mx-0 text-[#bfbfbf] text-[18px] sm:text-[21px] xl:text-[23px] leading-[1.42] tracking-[-0.46px] font-normal max-w-[809px] mb-[52px]">
                  With 6 years of experience and a proven track record of
                  success in designing innovative and engaging solutions for a
                  wide range of clients, including SaaS, fintech, B2B,
                  real-estate, healthcare, and e-commerce. I am confident in my
                  ability to create solutions that drive results and exceed
                  expectations.
                </p>
              </Reveal>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap md:flex-nowrap sm:items-start sm:justify-between gap-x-6 gap-y-8 w-full max-w-[809px] mx-auto lg:mx-0 pt-2">
                {STATS.map((stat, idx) => (
                  <Reveal
                    key={stat.label}
                    direction="up"
                    delay={280 + idx * 90}
                    className="shrink-0"
                  >
                    <div className="flex flex-col gap-[13px] items-center lg:items-start text-center lg:text-left text-white">
                      <span className="text-[38px] sm:text-[42px] xl:text-[48px] leading-none font-normal">
                        <AnimatedCounter value={stat.number} />
                      </span>
                      <span className="text-[15px] sm:text-[17px] xl:text-[20px] leading-normal font-normal whitespace-nowrap">
                        {stat.label}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Portfolio showcase"
        className="w-full bg-[#0c0e12] pt-[36px] pb-[90px]"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onTouchStart={(e) => {
          isPausedRef.current = true;
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          isPausedRef.current = false;
          const startX = touchStartXRef.current;
          const endX = e.changedTouches[0]?.clientX ?? null;
          if (startX !== null && endX !== null) {
            const delta = startX - endX;
            if (Math.abs(delta) > 40) {
              scrollStrip(delta > 0 ? "right" : "left");
            }
          }
          touchStartXRef.current = null;
        }}
      >
        <div className="max-w-[1162px] mx-auto px-6 lg:px-0">
          <Reveal direction="up">
            <div className="flex items-center justify-between mb-[65px]">
              <div className="bg-[#262626] rounded-[10px] h-[50px] px-[23px] inline-flex items-center justify-center transition-colors duration-300 hover:bg-[#fe5a00]">
                <span className="text-white text-[20px] font-medium leading-[24px] tracking-[-0.4px]">
                  @abdulhakim
                </span>
              </div>

              <div className="flex items-center gap-[20px]">
                <button
                  type="button"
                  onClick={() => scrollStrip("left")}
                  className="w-[24px] h-[24px] flex items-center justify-center opacity-80 hover:opacity-100 hover:-translate-x-0.5 transition-all touch-manipulation focus-visible:outline-2 focus-visible:outline-[#fe5a00]"
                  aria-label="Previous showcase slide"
                >
                  <Image
                    src="/icons/arrow_back_ios.svg"
                    alt="Previous"
                    width={24}
                    height={24}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStrip("right")}
                  className="w-[24px] h-[24px] flex items-center justify-center opacity-80 hover:opacity-100 hover:translate-x-0.5 transition-all touch-manipulation focus-visible:outline-2 focus-visible:outline-[#fe5a00]"
                  aria-label="Next showcase slide"
                >
                  <Image
                    src="/icons/arrow_forward_ios.svg"
                    alt="Next"
                    width={24}
                    height={24}
                  />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="overflow-hidden w-full">
            <div
              ref={trackRef}
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(-${activeIndex * stepPx}px, 0, 0)`,
                transition: isAnimating
                  ? "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none",
                willChange: "transform",
              }}
              className="flex items-center gap-[16px] sm:gap-[20px]"
            >
              {LOOP_SLIDES.map((item, idx) => {
                const isClone = idx < N || idx >= N * 2;
                const slideNum = (idx % N) + 1;
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    data-showcase-slide
                    role={isClone ? undefined : "group"}
                    aria-roledescription={isClone ? undefined : "slide"}
                    aria-label={isClone ? undefined : `${slideNum} of ${N}`}
                    aria-hidden={isClone ? true : undefined}
                    className="w-[calc(50%-8px)] sm:w-[calc(50%-10px)] lg:w-[236px] shrink-0"
                  >
                    <div className="group relative w-full h-[177px] rounded-[10px] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={`Showcase ${item.id}`}
                        fill
                        className="object-cover object-left transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 50vw, 240px"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {`Slide ${logicalIndex + 1} of ${N}`}
          </p>
        </div>
      </div>
    </section>
  );
}
