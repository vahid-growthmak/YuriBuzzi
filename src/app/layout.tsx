import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yuri Buzzi — Actor & Communication / Executive Presence Coach",
  description:
    "Yuri Buzzi is a London-based actor and ICF-accredited communication coach. Executive-presence and authentic-communication coaching for leaders who want to be heard.",
  openGraph: {
    title: "Yuri Buzzi — Actor & Communication / Executive Presence Coach",
    description:
      "Executive-presence and authentic-communication coaching from a working international actor.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
