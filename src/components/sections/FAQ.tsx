"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FAQS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative bg-[#0c0e12] pt-[100px] pb-[110px] overflow-hidden">
      <div className="max-w-[814px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal className="flex flex-col items-center text-center mb-[56px]">
          <div className="flex items-center gap-[12px] mb-[20px]">
            <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
            <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
              Ask Anything
            </span>
          </div>

          <h2 className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.15] lg:leading-[60px] text-white">
            <span className="font-bold tracking-[-2.16px]">Frequently </span>
            <span className="font-serif-italic italic font-normal">
              Asked Question
            </span>
          </h2>
        </Reveal>

        <div className="flex flex-col gap-[25px]">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} delay={idx * 70}>
                <div
                  className={`rounded-[10px] border transition-all duration-300 ${
                    isOpen
                      ? "bg-white/[0.05] border-white/20 px-[31px] pt-[25px] pb-[23px]"
                      : "bg-[#181a1e] border-white/10 hover:border-white/25 min-h-[88px] px-[31px] py-[26px]"
                  }`}
                >
                  <div className="w-full">
                    <button
                      onClick={() => toggle(faq.id)}
                      className="w-full flex items-center justify-between text-left gap-4"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`text-[20px] sm:text-[24px] leading-[1.5] tracking-[-0.96px] text-white transition-colors ${
                          isOpen ? "font-bold" : "font-semibold"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <div
                        className={`w-[24px] h-[24px] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      >
                        <Image
                          src={isOpen ? "/icons/minus.svg" : "/icons/plus.svg"}
                          alt={isOpen ? "Collapse" : "Expand"}
                          width={24}
                          height={24}
                        />
                      </div>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 mt-[20px]"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="font-normal text-[16px] leading-[20px] text-white max-w-[629px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
