import React from "react";
import { EXPERIENCES } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section className="relative bg-[#0c0e12] pt-[100px] pb-[110px] overflow-hidden">
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal direction="up">
          <div className="flex flex-col items-center text-center mb-[117px]">
            <div className="flex items-center gap-[13px] mb-[25px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
              <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
                Experience
              </span>
            </div>

            <h2 className="capitalize font-bold text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.18] lg:leading-[71px] tracking-[-0.8px] text-white max-w-[694px]">
              <span className="block">Take a look at</span>
              <span>
                my past{" "}
                <span className="font-serif-italic italic font-normal text-white">
                  experience
                </span>
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-2">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/20 -translate-x-1/2 pointer-events-none" />
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[1px] bg-white/20 -translate-y-1/2 pointer-events-none" />

          {EXPERIENCES.map((exp, index) => (
            <Reveal
              key={exp.company}
              direction="up"
              delay={index * 100}
              className={`flex flex-col ${
                index % 2 === 0
                  ? "md:pl-[39px] md:pr-[47px]"
                  : "md:pl-[61px] md:pr-[25px]"
              } ${index > 0 ? "pt-10" : ""} ${
                index < 3 ? "pb-10 border-b border-white/15" : ""
              } ${
                index < 2
                  ? "md:pt-0 md:pb-[74px] md:border-b-0"
                  : "md:pt-[93px] md:pb-0 md:border-b-0"
              }`}
            >
              <div className="flex items-center justify-between gap-4 mb-[8px]">
                <h3 className="capitalize text-[28px] sm:text-[32px] lg:text-[36px] leading-[38px] text-white">
                  {exp.company === "Fiverr Marketplace" ? (
                    <>
                      <span className="font-semibold tracking-[-1.8px]">
                        Fiverr{" "}
                      </span>
                      <span className="font-normal tracking-[-1.8px]">
                        Marketplace
                      </span>
                    </>
                  ) : exp.company === "Upwork Marketplace" ? (
                    <span className="font-normal tracking-[-0.36px]">
                      Upwork Marketplace
                    </span>
                  ) : (
                    <span className="font-semibold tracking-[-1.8px]">
                      {exp.company}
                    </span>
                  )}
                </h3>

                <span className="font-medium text-[16px] leading-[16px] tracking-[-0.16px] text-[#fe5a00] whitespace-nowrap">
                  {exp.period}
                </span>
              </div>

              <p className="capitalize font-normal text-[20px] leading-[24px] tracking-[-0.2px] text-white mb-[36px]">
                {exp.role}
              </p>

              <p className="capitalize font-normal text-[16px] leading-[26px] tracking-[0.32px] text-white max-w-[495px]">
                {exp.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
