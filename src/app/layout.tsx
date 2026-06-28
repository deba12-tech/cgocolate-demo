import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";
import PageTransition from "../components/PageTransition";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anmico Chocolates | Handmade & Customized Chocolates India",
  description: "Exquisite handmade chocolates, customized name bars, and trending Dubai pistachio kunafa bars crafted in Ranaghat, West Bengal, shipping all over India.",
  openGraph: {
    title: "Anmico Chocolates | Handmade & Customized Chocolates India",
    description: "Exquisite handmade chocolates, customized name bars, and trending Dubai pistachio kunafa bars crafted in Ranaghat, West Bengal, shipping all over India.",
    url: "https://anmicochocolates.vercel.app",
    siteName: "Anmico Chocolates",
    images: [
      {
        url: "/photos/profile_pic.jpg",
        width: 600,
        height: 600,
        alt: "Anmico Chocolates Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anmico Chocolates | Handmade & Customized Chocolates India",
    description: "Exquisite handmade chocolates, customized name bars, and trending Dubai pistachio kunafa bars crafted in Ranaghat, West Bengal, shipping all over India.",
    images: ["/photos/profile_pic.jpg"],
  },
  metadataBase: new URL("https://anmicochocolates.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="bg-[#FFFDF9] text-[#2C1A11] font-sans min-h-full flex flex-col selection:bg-[#2C1A11] selection:text-[#FFFDF9]">
        <PageTransition />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
