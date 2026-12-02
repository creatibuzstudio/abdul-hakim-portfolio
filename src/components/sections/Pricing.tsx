import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PRICING_PLANS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-[#0c0e12] pt-[110px] pb-[110px] overflow-hidden">
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal className="flex flex-col items-center text-center mb-[101px]">
          <div className="flex items-center gap-[12px] mb-[9px]">
            <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
            <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
              Pricing Plan
            </span>
          </div>

          <h2 className="capitalize font-bold text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.2] lg:leading-[71px] tracking-[-2.7px] text-white max-w-[777px]">
            Simple pricing. Standout{" "}
            <span className="font-serif-italic italic font-normal text-white">
              designs.
            </span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[38px]">
          {PRICING_PLANS.map((plan, idx) => (
            <Reveal key={plan.id} delay={idx * 120}>
              <div
                className="group w-full max-w-[561px] mx-auto min-h-[701px] lg:h-[701px] rounded-[10px] border-[1.5px] border-transparent p-[28.5px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background:
                    "radial-gradient(280px 180px at 0% 0%, rgba(254, 90, 0, 0.1) 0%, rgba(15, 15, 15, 0) 100%) padding-box, linear-gradient(#0f0f0f, #0f0f0f) padding-box, linear-gradient(150deg, #fe5a00 0%, rgba(254, 90, 0, 0.65) 22%, rgba(255, 255, 255, 0.06) 52%, rgba(255, 255, 255, 0.35) 100%) border-box",
                }}
              >
                <div>
                  <h3 className="font-bold text-[32px] leading-[1.2] tracking-[-1.6px] text-white mb-[10px]">
                    {plan.title}
                  </h3>
                  <p className="font-normal text-[16px] leading-[1.45] text-white/70 mb-[22px] lg:whitespace-nowrap">
                    {plan.subtitle}
                  </p>

                  <div className="flex items-baseline gap-[14px] mb-[12px]">
                    <span className="font-medium text-[50px] sm:text-[58px] leading-none tracking-[-2.9px] text-white group-hover:text-[#fe5a00] transition-colors duration-300">
                      {plan.price}
                    </span>
                    <span className="font-normal text-[16px] leading-[1.2] text-white/70">
                      {plan.frequency}
                    </span>
                  </div>

                  <p className="font-normal text-[20px] leading-[1.2] text-white/70 mb-[24px]">
                    {plan.note}
                  </p>

                  <div className="w-full h-[351px] bg-white/[0.04] border border-white/[0.08] rounded-[24px] group-hover:rounded-[15px] px-[42px] py-[25px] flex flex-col justify-between transition-all duration-300">
                    {plan.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-center gap-[12px] h-[20px]">
                        <div className="w-[20px] h-[20px] rounded-full bg-[#4a4a4a] flex items-center justify-center shrink-0">
                          <svg
                            className="w-[11px] h-[11px] text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="font-normal text-[16px] leading-[1.2] text-white whitespace-nowrap">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="#contact"
                  className="relative w-full h-[50px] shrink-0 rounded-[10px] flex items-center justify-center bg-[#181818] group-hover:bg-[#fe5a00] text-white transition-colors duration-300 mt-[16px]"
                >
                  <span className="font-medium text-[20px] leading-[24px] tracking-[-0.4px] text-white">
                    Choose This Plan
                  </span>
                  <span className="absolute right-[10px] w-[35px] h-[35px] rounded-[5px] bg-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <Image
                      src="/icons/upper_arrow.svg"
                      alt="Arrow"
                      width={13}
                      height={13}
                      className="invert block group-hover:hidden"
                    />
                    <Image
                      src="/icons/upper_arrow_orange.svg"
                      alt="Arrow"
                      width={13}
                      height={13}
                      className="hidden group-hover:block"
                    />
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
