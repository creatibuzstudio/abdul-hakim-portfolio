import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BLOGS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function Blog() {
  return (
    <section id="blog" className="relative bg-[#0c0e12] pt-[90px] pb-[110px] overflow-hidden">
      <div className="max-w-[1162px] mx-auto px-6 lg:px-0 relative z-10">
        <Reveal className="flex flex-col items-center text-center mb-[88px]">
          <div className="flex items-center gap-[12px] mb-[21px]">
            <span className="w-[10px] h-[10px] rounded-full bg-[#fe5a00] shrink-0" />
            <span className="text-[#fe5a00] text-[20px] leading-[20px] tracking-[0.4px] font-normal capitalize">
              Our Latest Blog
            </span>
          </div>

          <h2 className="capitalize font-bold text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.2] lg:leading-[71px] tracking-[-2.7px] text-white mb-[21px]">
            From my blog, design insights.
          </h2>

          <p className="font-medium text-[18px] lg:text-[20px] leading-[1.4] text-white max-w-[632px]">
            Helping Startup and brands launch faster with thoughtful product
            design and reliable development
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
          {BLOGS.map((blog, idx) => (
            <Reveal key={blog.id} delay={idx * 100}>
              <article className="group w-full max-w-[430px] sm:max-w-[460px] md:max-w-[366px] mx-auto min-h-[505px] sm:min-h-[520px] md:min-h-0 md:h-[463px] rounded-[10px] bg-[#191919] border border-[#686868] hover:border-[#686868]/50 hover:-translate-y-1.5 p-[14px_16px_30px] md:p-[12px_14px_29px] flex flex-col justify-between transition-all duration-300">
                <div>
                  <div className="relative w-full h-[255px] sm:h-[270px] md:h-[220px] rounded-[10px] overflow-hidden bg-zinc-900">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 460px, 340px"
                    />
                  </div>

                  <div className="px-[9px] mt-[30px]">
                    <p className="text-[#767676] text-[16px] leading-[20px] tracking-[-0.56px] font-normal mb-[10px]">
                      {blog.date}
                    </p>
                    <h3
                      className={`text-[#767676] group-hover:text-white/90 transition-colors duration-300 text-[20px] leading-[32px] tracking-[-0.7px] ${
                        blog.id === 1 ? "font-semibold" : "font-normal"
                      }`}
                    >
                      {blog.title}
                    </h3>
                  </div>
                </div>

                <div className="px-[9px]">
                  <Link
                    href="#contact"
                    className="w-[216px] h-[50px] rounded-[10px] pl-[17px] pr-[8px] inline-flex items-center justify-between bg-white text-black group-hover:bg-[#fe5a00] group-hover:text-white transition-colors duration-300"
                  >
                    <span className="font-medium text-[20px] leading-[24px] tracking-[-0.4px] whitespace-nowrap">
                      Book a Free Call
                    </span>
                    <span className="relative w-[35px] h-[35px] rounded-[5px] bg-black group-hover:bg-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <Image
                        src="/icons/upper_arrow.svg"
                        alt="Arrow"
                        width={14}
                        height={14}
                        className="block group-hover:hidden"
                      />
                      <Image
                        src="/icons/upper_arrow_orange.svg"
                        alt="Arrow"
                        width={14}
                        height={14}
                        className="hidden group-hover:block"
                      />
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
