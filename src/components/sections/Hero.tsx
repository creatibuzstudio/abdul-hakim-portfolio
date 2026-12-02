import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[916px] lg:h-[916px] bg-black overflow-hidden">
      <div
        className="animate-glow-tr absolute right-[-260px] top-[-260px] w-[980px] h-[980px] rounded-full pointer-events-none select-none"
        style={{
          background:
            "radial-gradient(circle, #ff6a1a 0%, #fe5a00 28%, rgba(210, 62, 0, 0.42) 52%, rgba(0, 0, 0, 0) 72%)",
        }}
      />

      <div
        className="animate-glow-bl absolute left-[-420px] bottom-[-320px] w-[1020px] h-[1020px] rounded-full pointer-events-none select-none"
        style={{
          background:
            "radial-gradient(circle, #ff6a1a 0%, #fe5a00 28%, rgba(210, 62, 0, 0.38) 52%, rgba(0, 0, 0, 0) 72%)",
        }}
      />

      <div
        className="absolute left-[32%] top-[200px] w-[620px] h-[620px] rounded-full pointer-events-none select-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 38%, rgba(0, 0, 0, 0) 68%)",
        }}
      />

      <div className="absolute inset-0 flex items-stretch pointer-events-none z-[1]">
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className="backdrop-blur-[50px] h-full flex-1"
            style={{
              backgroundImage:
                "linear-gradient(89.57deg, rgba(255, 255, 255, 0.015) 3.52%, rgba(0, 0, 0, 0.24) 50.12%, rgba(255, 255, 255, 0.015) 101.43%)",
            }}
          />
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto h-full relative z-10 px-6 lg:px-[143px] pt-[136px] sm:pt-[190px] lg:pt-[325px] pb-0 flex flex-col justify-between lg:block">
        <div className="relative z-20 max-w-[640px]">
          <div
            className="animate-hero-up flex items-center gap-[13px] mb-[9px]"
            style={{ animationDelay: "80ms" }}
          >
            <span className="w-[10px] h-[10px] rounded-full bg-white shrink-0" />
            <span className="text-white text-[18px] sm:text-[20px] leading-[30px] tracking-[0.4px] font-normal capitalize">
              UI UX Designer
            </span>
          </div>

          <h1
            className="animate-hero-up font-medium text-[42px] sm:text-[68px] lg:text-[88px] leading-[1.05] lg:leading-[80px] tracking-[-2px] sm:tracking-[-3px] lg:tracking-[-5.28px] text-white mb-[20px] sm:mb-[28px] lg:whitespace-nowrap"
            style={{ animationDelay: "180ms" }}
          >
            I&apos;m Abdul Hakim
          </h1>

          <p
            className="animate-hero-up font-normal text-[18px] sm:text-[24px] lg:text-[32px] leading-[1.35] lg:leading-[40px] tracking-[0.32px] lg:tracking-[0.64px] text-white max-w-[640px] mb-[32px] sm:mb-[49px] capitalize"
            style={{ animationDelay: "280ms" }}
          >
            I create thoughtful user experiences, intuitive interfaces,and
            scalable design systems for web and mobile products.
          </p>

          <div
            className="animate-hero-up flex flex-wrap items-center gap-6 sm:gap-[41px]"
            style={{ animationDelay: "380ms" }}
          >
            <Link
              href="#contact"
              className="group w-[216px] h-[50px] bg-[#fe5a00] hover:bg-[#e55100] text-white pl-[17px] pr-[8px] rounded-[10px] flex items-center justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(254,90,0,0.65)]"
            >
              <span className="font-medium text-[20px] leading-[24px] tracking-[-0.4px] whitespace-nowrap">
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

            <Link
              href="#work"
              className="group inline-flex items-center gap-[15px] text-white hover:text-[#fe5a00] font-medium text-[20px] leading-[24px] tracking-[-0.4px] transition-colors"
            >
              <span>Explore Project</span>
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

        <div
          className="animate-hero-up relative lg:absolute lg:left-[704px] lg:top-[182px] w-full max-w-[460px] sm:max-w-[540px] lg:max-w-[591px] h-[420px] sm:h-[580px] lg:h-[734px] mx-auto mt-26 lg:mt-0 pointer-events-none z-10"
          style={{ animationDelay: "220ms" }}
        >
          <Image
            src="/images/Cinematic_Portrait.png"
            alt="Abdul Hakim — UI UX Designer"
            fill
            priority
            className="object-contain object-bottom ml-[114px]"
            sizes="(max-width: 1024px) 100vw, 591px"
          />
          <Image
            src="/images/Ellipse_4347.png"
            alt="Abdul Hakim — UI UX Designer"
            fill
            priority
            className="object-contain object-bottom  ml-20 mt-20 md:ml-48 md:mt-12"
            sizes="(max-width: 1024px) 100vw, 591px"
          />
        </div>

        <div className="hidden lg:block absolute left-[1119px] bottom-0 w-[320px] h-[200px] pointer-events-none z-20">
          <Image
            src="/images/Ellipse_grad_bottom_center_crop.svg"
            alt=""
            fill
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
