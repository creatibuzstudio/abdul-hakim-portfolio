import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdul Hakim — UI/UX Product Designer",
  description:
    "Product Designer crafting meaningful digital experiences. Specialized in SaaS, fintech, B2B, and scalable design systems.",
  icons: {
    icon: "/icons/draw_orange.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakarta.variable} ${dmSerif.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#0e0e0e] text-[#f5f5f5] font-sans antialiased selection:bg-[#fe5a00] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
