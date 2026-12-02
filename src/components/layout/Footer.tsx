import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-black min-h-[589px] lg:h-[589px] pt-[87px] pb-[45px] overflow-hidden"
    >
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10 flex flex-col justify-between h-full">
        <div>
          <Reveal className="mb-[91px]">
            <h2 className="capitalize text-[44px] sm:text-[64px] lg:text-[90px] leading-[1.1] lg:leading-[100px] tracking-[-2.5px] lg:tracking-[-4.5px]">
              <span className="block font-normal text-white">Lets build</span>
              <span className="block font-serif-regular font-normal text-[#4b4747]">
                incredible work together
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-[46px]">
            <Reveal delay={80} className="flex flex-col">
              <span className="capitalize font-medium text-[20px] leading-[40px] tracking-[-1px] text-white mb-[5px]">
                Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-normal text-[20px] leading-[30px] tracking-[-1px] text-white hover:text-[#fe5a00] transition-colors"
              >
                {PROFILE.email}
              </a>
            </Reveal>

            <Reveal delay={160} className="flex flex-col">
              <span className="capitalize font-medium text-[20px] leading-[40px] tracking-[-1px] text-white mb-[5px]">
                Call me
              </span>
              <a
                href="#contact"
                className="capitalize font-normal text-[20px] leading-[30px] tracking-[-1px] text-white hover:text-[#fe5a00] transition-colors"
              >
                Book Free Consultation
              </a>
            </Reveal>

            <Reveal delay={240} className="flex flex-col">
              <span className="capitalize font-medium text-[20px] leading-[40px] tracking-[-1px] text-white mb-[10px]">
                Social Media
              </span>
              <div className="flex items-center gap-[12px]">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[36px] h-[36px] rounded-[10px] bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[#fe5a00] hover:border-[#fe5a00] hover:-translate-y-1 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px] object-contain"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <div className="w-full h-[1px] bg-white/20 mb-[17px]" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[16px] leading-[24px] font-normal text-white">
            <p>{PROFILE.copyright}</p>

            <div className="flex items-center gap-[32px] lg:gap-[50px]">
              <Link href="#" className="hover:text-[#fe5a00] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="#" className="hover:text-[#fe5a00] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-[#fe5a00] transition-colors">
                Cookies Policy
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
