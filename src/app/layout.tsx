import type { Metadata } from "next";
import { Amiri, JetBrains_Mono, Open_Sans } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmad Dzulfikar As Shavy | Cyber Operations Portfolio",
  description:
    "Computer Science student at Universitas Indonesia focused on web exploitation, penetration testing, secure backend engineering, CTF, and practical cybersecurity.",
  keywords: [
    "Ahmad Dzulfikar As Shavy",
    "Cybersecurity Portfolio",
    "Universitas Indonesia",
    "Web Exploitation",
    "Penetration Testing",
    "Secure Backend Engineering",
  ],
  authors: [{ name: "Ahmad Dzulfikar As Shavy" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${amiri.variable} ${openSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#06101b] text-slate-100">{children}</body>
    </html>
  );
}
