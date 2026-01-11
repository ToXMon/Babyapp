import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LittleVoices AI",
  description: "A warm, multilingual AI companion for babies and caregivers - singing, soothing, and engaging",
  keywords: ["baby", "lullaby", "songs", "multilingual", "yoruba", "portuguese", "english", "ai"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-50 text-gray-800`}
      >
        {children}
      </body>
    </html>
  );
}
