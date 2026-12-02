"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, PROFILE } from "@/lib/constants";

let supportsDisplayTransition: boolean | undefined;
function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const openMenu = () => {
    const el = drawerRef.current;
    if (el) {
      el.removeAttribute("data-closing");
      el.hidden = false;
    }
    setMobileMenuOpen(true);
  };

  const closeMenu = async () => {
    setMobileMenuOpen(false);
    const el = drawerRef.current;
    if (!el) return;

    if (canTransitionDisplay()) {
      el.hidden = true;
    } else {
      el.setAttribute("data-closing", "");
    }

    const animations = el.getAnimations();
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 2000)),
      ]);
    }

    if (el.hasAttribute("data-closing")) {
      el.removeAttribute("data-closing");
      el.hidden = true;
    }
  };

  const toggleMenu = () => {
    if (mobileMenuOpen) {
      void closeMenu();
    } else {
      openMenu();
    }
  };

  return (
    <header className="absolute top-6 sm:top-[58px] left-0 right-0 z-50 flex justify-center px-4">
      <nav className="animate-hero-nav w-full max-w-[961px] h-[74px] sm:h-[86px] bg-[#161616] rounded-[10px] pl-[12px] sm:pl-[15px] pr-[12px] sm:pr-[17px] flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-[12px] sm:gap-[15px] shrink-0 min-w-0"
        >
          <div className="relative w-[48px] h-[48px] sm:w-[58px] sm:h-[58px] rounded-[8px] overflow-hidden shrink-0">
            <Image
              src="/images/portrait.png"
              alt={PROFILE.name}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
              sizes="58px"
            />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <span className="font-bold text-white text-[17px] sm:text-[20px] leading-[22px] sm:leading-[24px] uppercase whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="text-[11px] sm:text-[13px] leading-[18px] sm:leading-[20px] text-white uppercase tracking-[2px] sm:tracking-[2.99px] font-normal whitespace-nowrap">
              {PROFILE.role}
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-[32px] text-[16px] font-medium text-white">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative transition-colors hover:text-[#fe5a00] duration-200 whitespace-nowrap after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#fe5a00] after:transition-all after:duration-300 hover:after:w-full ${
                idx > 0 ? "tracking-[-0.32px]" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="#contact"
            className="hidden sm:flex group w-[153px] h-[50px] bg-[#fe5a00] hover:bg-[#e55100] text-white pl-[15px] pr-[9px] rounded-[10px] font-medium text-[16px] leading-[24px] tracking-[-0.32px] shadow-[0px_4px_70px_0px_#fe5a00] items-center justify-between transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="whitespace-nowrap">Contact Us</span>
            <span className="w-[35px] h-[35px] rounded-[5px] bg-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <Image
                src="/icons/upper_arrow_orange.svg"
                alt="Arrow"
                width={13}
                height={13}
              />
            </span>
          </Link>

          <button
            onClick={toggleMenu}
            className="lg:hidden w-[42px] h-[42px] flex items-center justify-center rounded-[8px] bg-zinc-800/80 text-zinc-200 hover:text-white shrink-0 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div
        ref={drawerRef}
        hidden
        className="mobile-drawer lg:hidden absolute top-[84px] sm:top-[96px] left-4 right-4 bg-[#161616] border border-white/10 rounded-[10px] p-6 shadow-2xl flex-col gap-4"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={() => void closeMenu()}
            className="text-base font-medium text-white hover:text-[#fe5a00] py-2 border-b border-white/5 transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="#contact"
          onClick={() => void closeMenu()}
          className="sm:hidden mt-2 group w-full h-[50px] bg-[#fe5a00] hover:bg-[#e55100] text-white pl-[17px] pr-[9px] rounded-[10px] font-medium text-[16px] leading-[24px] tracking-[-0.32px] flex items-center justify-between transition-all"
        >
          <span className="whitespace-nowrap">Contact Us</span>
          <span className="w-[35px] h-[35px] rounded-[5px] bg-white flex items-center justify-center shrink-0">
            <Image
              src="/icons/upper_arrow_orange.svg"
              alt="Arrow"
              width={13}
              height={13}
            />
          </span>
        </Link>
      </div>
    </header>
  );
}
