"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Projects() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (
      window.CSS?.supports?.(
        "(animation-timeline: view()) and (animation-range: entry)"
      ) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const layers = Array.from(
      wrapper.querySelectorAll<HTMLElement>(".project-parallax-layer")
    );
    const images = Array.from(
      wrapper.querySelectorAll<HTMLElement>(".project-parallax-img")
    );

    const onScroll = () => {
      if (window.innerWidth >= 1024) {
        layers.forEach((layer) => {
          layer.style.transform = "";
        });
        images.forEach((img) => {
          img.style.transform = "";
        });
        return;
      }

      const scrollY = window.scrollY;
      const wrapperRect = wrapper.getBoundingClientRect();
      const wrapperTop = wrapperRect.top + scrollY;
      const wrapperHeight = wrapperRect.height;
      const windowHeight = window.innerHeight;

      if (
        scrollY >= wrapperTop - windowHeight &&
        scrollY <= wrapperTop + wrapperHeight
      ) {
        const scrollPercent =
          (scrollY - (wrapperTop - windowHeight)) /
          (wrapperHeight + windowHeight);

        layers.forEach((layer, index) => {
          const initialTranslateY = 50 + 55 * index;
          const translateY = initialTranslateY * (1 - 1.35 * scrollPercent);
          layer.style.transform = `translateY(${translateY}px)`;
        });

        images.forEach((img) => {
          const rect = img.getBoundingClientRect();
          const imgProgress = Math.min(
            1,
            Math.max(0, 1 - (rect.top + rect.height / 2) / windowHeight)
          );
          const imgY = -32 + imgProgress * 64;
          img.style.transform = `scale(1.18) translateY(${imgY}px)`;
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.addEventListener("scroll", onScroll, { passive: true });
          } else {
            window.removeEventListener("scroll", onScroll);
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(wrapper);
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="work"
      className="relative bg-[#0c0e12] pt-[100px] pb-[110px] overflow-hidden"
    >
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal direction="up">
          <div className="flex flex-col items-center text-center mb-[112px]">
            <div className="flex items-center gap-[12px] mb-[22px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
              <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
                Latest Work
              </span>
            </div>

            <h2 className="font-bold text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.2] tracking-[-2.4px] text-white mb-[22px]">
              Latest Projects
            </h2>

            <p className="font-normal text-[18px] lg:text-[20px] leading-[1.4] text-white max-w-[561px]">
              A selection of recent projects showcasing my approach to design,
              development, and digital problem-solving.
            </p>
          </div>
        </Reveal>

        <div
          ref={wrapperRef}
          className="projects-parallax-wrapper grid grid-cols-1 lg:grid-cols-2 gap-x-[20px] gap-y-[64px] lg:gap-y-[46px] mb-[103px]"
        >
          {PROJECTS.map((project, index) => (
            <div key={project.id} className="project-parallax-layer">
              <Reveal direction="up" delay={(index % 2) * 110}>
                <div className="group w-full max-w-[571px] mx-auto flex flex-col">
                  <div
                    className={`relative w-full h-[320px] sm:h-[380px] lg:h-[429px] ${
                      index % 2 === 0 ? "rounded-[12px]" : "rounded-[10px]"
                    } overflow-hidden bg-zinc-900`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="project-parallax-img object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 100vw, 571px"
                    />
                  </div>

                  <div className="mt-[22px] flex items-start justify-between gap-4">
                    <h3 className="font-medium text-[20px] leading-[24px] text-white max-w-[268px] transition-colors group-hover:text-[#fe5a00]">
                      {project.title}
                    </h3>

                    <Link
                      href={project.link}
                      className="inline-flex items-center gap-[16px] text-white group-hover:text-[#fe5a00] font-medium text-[20px] leading-[24px] tracking-[-0.4px] shrink-0 transition-colors"
                    >
                      <span>Open Project</span>
                      <Image
                        src="/icons/upper_arrow.svg"
                        alt="Arrow"
                        width={14}
                        height={14}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal direction="up">
          <div className="flex flex-col items-center text-center">
            <p className="font-medium text-[18px] lg:text-[20px] leading-[1.4] text-white max-w-[442px] mb-[35px]">
              A collection of projects focused on usability, accessibility, and
              real-world impact.
            </p>

            <Link
              href="#work"
              className="group w-[216px] h-[50px] bg-[#fe5a00] hover:bg-[#e55100] text-white pl-[17px] pr-[8px] rounded-[10px] flex items-center justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(254,90,0,0.65)]"
            >
              <span className="font-medium text-[20px] leading-[24px] tracking-[-0.4px] whitespace-nowrap">
                View All Project
              </span>
              <span className="w-[35px] h-[35px] rounded-[5px] bg-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <Image
                  src="/icons/upper_arrow_orange.svg"
                  alt="Arrow"
                  width={14}
                  height={14}
                />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
