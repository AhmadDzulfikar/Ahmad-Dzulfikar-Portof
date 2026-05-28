"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type ExploreCardProps = {
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  heading: string;
  description: string;
  buttonLabel: string;
  eyebrow: string;
  accent?: "cyan" | "ember";
};

export function ExploreCard({
  href,
  icon: Icon,
  heading,
  description,
  buttonLabel,
  eyebrow,
  accent = "cyan",
}: ExploreCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const iconTone =
    accent === "ember"
      ? "border-orange-300/25 bg-orange-300/10 text-orange-100"
      : "border-cyan-300/25 bg-cyan-300/10 text-cyan-100";
  const buttonTone =
    accent === "ember"
      ? "border-orange-300/35 text-orange-100 hover:border-orange-200 hover:bg-orange-300/10"
      : "border-cyan-300/35 text-cyan-100 hover:border-cyan-200 hover:bg-cyan-300/10";

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group"
    >
      <Link
        href={href}
        className="glass-card block cursor-pointer rounded-[24px] p-6 transition duration-300 hover:border-cyan-300/30 hover:shadow-[0_0_44px_rgba(52,245,255,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-5">
            <span
              className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border transition duration-300 group-hover:rotate-3 group-hover:scale-105 ${iconTone}`}
            >
              <Icon size={26} />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500">{eyebrow}</p>
              <h3 className="mt-2 font-heading text-4xl leading-tight text-white">{heading}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{description}</p>
            </div>
          </div>

          <span
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-5 py-3 font-mono text-sm transition ${buttonTone}`}
          >
            {buttonLabel}
            <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
