"use client";

import React, { useState } from "react";
import Image from "next/image";
import { TESTIMONIAL } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Testimonial() {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials = [TESTIMONIAL];
  const current = testimonials[activeIdx];

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative bg-[#0c0e12] pt-[100px] pb-[110px] overflow-hidden">
      <div className="max-w-[1182px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal className="flex flex-col items-center text-center mb-[79px]">
          <div className="flex items-center gap-[12px] mb-[8px]">
            <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
            <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
              Client Feedback
            </span>
          </div>

          <h2 className="capitalize font-bold text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.2] lg:leading-[71px] tracking-[-2.7px] text-white mb-[17px]">
            Why Clients{" "}
            <span className="font-serif-italic italic font-normal text-white">
              Trust Me
            </span>
          </h2>

          <p className="font-medium text-[18px] lg:text-[20px] leading-[1.4] text-white max-w-[597px]">
            Helping Startup and brands launch faster with thoughtful product
            design and reliable development
          </p>
        </Reveal>

        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-[21px]">
          <Reveal delay={0} className="w-full lg:w-[289px] shrink-0">
            <div className="group relative w-full h-[382px] rounded-[18px] overflow-hidden bg-zinc-900">
              <Image
                src={current.avatar}
                alt={current.author}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 289px"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="w-full lg:w-[571px] shrink-0">
            <div className="w-full min-h-[382px] lg:h-[382px] rounded-[15px] bg-[#191919] px-[27px] pt-[35px] pb-[28px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <span className="inline-block font-bold text-[16px] leading-normal text-[#fe5a00] mb-[28px]">
                  Review
                </span>
                <p className="font-normal text-[18px] sm:text-[20px] leading-[1.38] text-white max-w-[521px]">
                  {current.quote}
                </p>
              </div>

              <div className="flex items-end justify-between pt-6">
                <div>
                  <h4 className="font-bold text-[28px] leading-[1.43] tracking-[-1.68px] text-[#fe5a00]">
                    {current.author}
                  </h4>
                  <p className="font-medium text-[16px] leading-[1.43] tracking-[-0.4px] text-white">
                    {current.title}
                  </p>
                </div>

                <div className="flex items-center gap-[9px] mb-[6px]">
                  <button
                    onClick={prev}
                    className="w-[32px] h-[31px] rounded-[5px] bg-[#fe5a00] hover:bg-[#e55100] hover:scale-105 active:scale-95 flex items-center justify-center transition-all"
                    aria-label="Previous testimonial"
                  >
                    <Image
                      src="/icons/arrow_back_ios.svg"
                      alt="Previous"
                      width={16}
                      height={16}
                    />
                  </button>
                  <button
                    onClick={next}
                    className="w-[32px] h-[31px] rounded-[5px] bg-[#fe5a00] hover:bg-[#e55100] hover:scale-105 active:scale-95 flex items-center justify-center transition-all"
                    aria-label="Next testimonial"
                  >
                    <Image
                      src="/icons/arrow_forward_ios.svg"
                      alt="Next"
                      width={16}
                      height={16}
                    />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200} className="w-full lg:w-[278px] shrink-0">
            <div className="w-full min-h-[382px] lg:h-[382px] rounded-[15px] bg-[#191919] px-[19px] pt-[23px] pb-[31px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <span className="font-normal text-[16px] leading-normal text-white">
                Facts Number
              </span>

              <div>
                <div className="font-bold text-[60px] leading-[71px] tracking-[-3px] text-white mb-[15px]">
                  {current.facts.percentage}
                </div>
                <p className="font-normal text-[14px] leading-normal text-white max-w-[247px]">
                  {current.facts.label}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
