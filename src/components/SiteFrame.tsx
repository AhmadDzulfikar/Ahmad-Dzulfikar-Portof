import type { ReactNode } from "react";
import { AnimatedBackground } from "./AnimatedBackground";
import { Navbar } from "./Navbar";

type SiteFrameProps = {
  children: ReactNode;
};

export function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06101b] font-sans text-slate-100">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <footer className="relative z-10 border-t border-cyan-300/10 px-6 py-8 text-center font-mono text-xs text-slate-500">
        <span>trace://dzulfikar</span>
        <span className="mx-3 text-cyan-300/40">::</span>
        <span>static cyber operations portfolio</span>
      </footer>
    </div>
  );
}
