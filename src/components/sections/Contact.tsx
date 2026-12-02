"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/lib/constants";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="consultation" className="relative py-24 md:py-32 bg-[#0e0e0e] overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1280px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#fe5a00] shrink-0" />
              <span className="text-sm font-medium text-[#fe5a00] tracking-wider uppercase">
                Get In Touch
              </span>
            </div>

            <h2 className="font-heading font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.15] mb-6">
              Let&apos;s build something{" "}
              <span className="font-serif-italic text-[#fe5a00]">remarkable</span>.
            </h2>

            <p className="font-sans text-zinc-300 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-[500px]">
              Ready to elevate your SaaS platform, web app, or mobile experience? Share your project details and let&apos;s schedule a 30-minute discovery call.
            </p>

            <div className="flex flex-col gap-4 text-zinc-400">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#fe5a00]" />
                <span>Response within 24 business hours</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#fe5a00]" />
                <span>Direct consultation with Lead Designer Abdul Hakim</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#fe5a00]" />
                <span>Free high-level UX audit &amp; scope breakdown</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-[24px] bg-[#161616] border border-white/5 shadow-2xl relative">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#fe5a00]/20 text-[#fe5a00] flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-white mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="font-sans text-zinc-400">
                    Thank you for reaching out. We will review your project details and email you back at{" "}
                    <span className="text-white font-medium">{PROFILE.email}</span> within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3.5 rounded-[12px] bg-[#202020] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#fe5a00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3.5 rounded-[12px] bg-[#202020] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#fe5a00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Project Type
                    </label>
                    <select className="w-full px-4 py-3.5 rounded-[12px] bg-[#202020] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#fe5a00] transition-colors">
                      <option value="saas">SaaS Product Design</option>
                      <option value="web-mobile">Web &amp; Mobile App</option>
                      <option value="design-system">Design System</option>
                      <option value="monthly-retainer">Monthly Retainer ($1500/mo)</option>
                      <option value="ux-audit">UX Audit &amp; Strategy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Project Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your product goals, timeline, and budget..."
                      className="w-full px-4 py-3.5 rounded-[12px] bg-[#202020] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#fe5a00] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group mt-2 w-full flex items-center justify-center gap-3 bg-[#fe5a00] hover:bg-[#e04f00] text-white py-4 rounded-[12px] font-heading font-medium text-base shadow-[0_4px_30px_rgba(254,90,0,0.35)] transition-all hover:scale-[1.01]"
                  >
                    <span>Send Inquiry</span>
                    <span className="w-7 h-7 rounded-[6px] bg-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <Image
                        src="/icons/upper_arrow_orange.svg"
                        alt="Arrow"
                        width={12}
                        height={12}
                      />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
