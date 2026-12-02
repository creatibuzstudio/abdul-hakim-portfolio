import React from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function FounderStory() {
  return (
    <section className="relative bg-[#0c0e12] py-[90px] lg:py-[110px] overflow-hidden">
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal direction="up">
          <h2 className="capitalize font-bold text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.18] lg:leading-[71px] tracking-[-2px] lg:tracking-[-3px] text-white max-w-[820px] mb-[52px]">
            <span className="block">A Creatibuz journey —</span>
            <span className="block lg:whitespace-nowrap">
              how Hakim made it happen.
            </span>
          </h2>
        </Reveal>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-[36px]">
          <Reveal
            direction="left"
            delay={100}
            className="w-full max-w-[447px] shrink-0"
          >
            <div className="group relative w-full h-[486px] rounded-[20px] bg-gradient-to-b from-[#fe5a00] to-black overflow-hidden flex items-center justify-center">
              <div className="relative w-[385px] h-[475px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <Image
                  src="/images/Firefly_front.png"
                  alt="Abdul Hakim — Founder & CEO Creatibuz Studio"
                  fill
                  className="object-cover object-top mt-4 md:mt-0"
                  sizes="385px"
                />
              </div>
            </div>
          </Reveal>

          <div className="flex-1 max-w-[668px] pt-0 lg:pt-[26px] flex flex-col items-start">
            <Reveal direction="right" delay={180}>
              <div className="capitalize font-light text-[20px] sm:text-[22px] lg:text-[24px] leading-[34px] lg:leading-[40px] tracking-[-1.2px] text-white mb-[48px]">
                <p className="mb-[40px]">
                  <span className="font-bold">
                    Hello there! I’m Abdul Hakim,
                  </span>{" "}
                  Lead UX Designer and founder &amp; CEO of Creatibuz Studio.
                  With 6+ years of experience, I’ve designed for SaaS founder
                  and Startup, and 40+ products across 20 industries.
                </p>
                <p>
                  My passion for UX turned into a mission –{" "}
                  <span className="font-bold">
                    building Creatibuz Studio Agency
                  </span>{" "}
                  to create products that drive real business impact for clients
                  in 10+ countries.
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={260}>
              <Link
                href="#contact"
                className="group w-[216px] h-[50px] rounded-[10px] bg-[#fe5a00] hover:bg-[#e55100] pl-[17px] pr-[8px] inline-flex items-center justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(254,90,0,0.65)]"
              >
                <span className="font-medium text-[20px] leading-[24px] tracking-[-0.4px] text-white whitespace-nowrap">
                  Book a Free Call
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
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
