import React from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function BannerCTA() {
  return (
    <section className="relative w-full bg-[#0c0e12] py-[80px] overflow-hidden">
      <div
        className="relative w-full min-h-[478px] lg:h-[478px] overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(157.01deg, rgb(254, 90, 0) 14.15%, rgb(0, 0, 0) 71.28%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay overflow-hidden opacity-60">
          <Image
            src="/images/Background.svg"
            alt=""
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="relative w-full max-w-[1440px] mx-auto min-h-[478px] lg:h-[478px] flex flex-col lg:block">
          <div className="relative z-20 px-6 sm:px-12 lg:px-0 lg:pl-[221px] pt-12 lg:pt-[99px] pb-8 lg:pb-0 max-w-[760px]">
            <Reveal direction="up">
              <h2 className="font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.2] lg:leading-[48px] tracking-[-2px] text-white max-w-[532px] mb-[27px]">
                Have an idea? Let&apos;s get in touch that actually converts?
              </h2>
            </Reveal>

            <Reveal direction="up" delay={100}>
              <p className="font-normal text-[16px] leading-[24px] text-white max-w-[465px] mb-[65px]">
                Stop waiting weeks for design feedback. Get your first draft in
                48 hours and launch your product before your competitors even
                finish planning.
              </p>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <Link
                href="#contact"
                className="group w-[255px] h-[50px] bg-white hover:bg-zinc-100 text-black pl-[19px] pr-[8px] rounded-[10px] inline-flex items-center justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <span className="font-medium text-[20px] leading-[24px] tracking-[-0.4px] text-black whitespace-nowrap">
                  Request Free Audit
                </span>
                <span className="w-[35px] h-[35px] rounded-[5px] bg-[#fe5a00] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <Image
                    src="/icons/upper_arrow.svg"
                    alt="Arrow"
                    width={14}
                    height={14}
                  />
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal
            direction="up"
            delay={150}
            className="relative lg:absolute lg:left-[757px] lg:bottom-0 w-full max-w-[458px] h-[380px] sm:h-[430px] lg:h-[471px] mx-auto pointer-events-none z-10"
          >
            <Image
              src="/images/Firefly_45_deg.png"
              alt="Abdul Hakim"
              fill
              className="object-contain object-bottom"
              sizes="(max-width: 1024px) 100vw, 458px"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
