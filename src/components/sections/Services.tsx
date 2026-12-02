import React from "react";
import Image from "next/image";
import { SERVICES } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-[#0c0e12] pt-[100px] pb-[110px] overflow-hidden"
    >
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal direction="up">
          <div className="flex flex-col items-center text-center mb-[87px]">
            <div className="flex items-center gap-[12px] mb-[12px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
              <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
                My Service
              </span>
            </div>

            <h2 className="capitalize font-bold text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.2] lg:leading-[74px] tracking-[-3px] text-white max-w-[694px]">
              Designing Seamless Digital{" "}
              <span className="font-serif-italic italic font-normal text-white">
                Experiences
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} direction="up" delay={idx * 80}>
              <div className="group w-full max-w-[571px] mx-auto min-h-[184px] lg:h-[184px] rounded-[15px] bg-[#191919] border border-transparent hover:border-[#fe5a00]/40 px-[42px] pt-[34px] pb-[26px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_-12px_rgba(254,90,0,0.18)]">
                <div className="flex items-center gap-[21px]">
                  <div className="w-[45px] h-[45px] rounded-[5px] bg-[#303030] group-hover:bg-[#3a281f] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110">
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={24}
                      height={24}
                    />
                  </div>
                  <h3 className="font-bold text-[20px] sm:text-[24px] leading-[24px] tracking-[-1px] text-[#f3f3f3] group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                </div>

                <p className="font-normal text-[14px] leading-[20px] text-[#f3f3f3] max-w-[470px]">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
