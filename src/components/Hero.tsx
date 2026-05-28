"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, ExternalLink, Mail, Radar, ShieldCheck, Terminal } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { profile, rotatingRoles } from "@/data/profile";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(rotatingRoles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const current = rotatingRoles[roleIndex];
    const doneTyping = displayed === current && !deleting;
    const doneDeleting = displayed === "" && deleting;
    const delay = doneTyping ? 1200 : deleting ? 34 : 58;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }

      if (doneDeleting) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % rotatingRoles.length);
        return;
      }

      setDisplayed((value) =>
        deleting ? current.slice(0, Math.max(0, value.length - 1)) : current.slice(0, value.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, displayed, prefersReducedMotion, roleIndex]);

  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-[1.03fr_0.97fr] lg:px-8 lg:pt-28">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 font-mono text-xs text-cyan-100 shadow-[0_0_30px_rgba(52,245,255,0.08)]">
          <Terminal size={14} />
          <span>{profile.badge}</span>
        </div>

        <h1 className="font-heading text-5xl leading-[0.98] text-white sm:text-7xl lg:text-8xl">
          {profile.name}
        </h1>

        <p className="mt-5 text-lg font-semibold text-cyan-100/90 sm:text-xl">{profile.subtitle}</p>

        <p className="terminal-cursor mt-5 min-h-8 font-mono text-sm text-slate-200 sm:text-base">
          <span className="text-orange-300">{profile.typedPrefix}</span>{" "}
          <span className="text-cyan-200">{displayed}</span>
        </p>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{profile.intro}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-mono text-sm font-semibold text-slate-950 transition hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            open_cv.sh
            <ExternalLink size={16} />
          </a>
          <a
            href={profile.links.resume}
            download
            className="inline-flex items-center justify-center gap-2 rounded-full border border-orange-300/40 px-5 py-3 font-mono text-sm font-semibold text-orange-100 transition hover:border-orange-200 hover:bg-orange-400/10 focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            download_cv.pdf
            <Download size={16} />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/35 px-5 py-3 font-mono text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            &gt; View Projects
            <ArrowDownRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-500/25 bg-slate-900/55 px-5 py-3 font-mono text-sm font-semibold text-slate-100 transition hover:border-slate-300/50 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            Contact Me
            <Mail size={16} />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="glass-card cyan-glow relative overflow-hidden rounded-[24px] p-5 sm:p-6"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative aspect-square w-32 shrink-0 overflow-hidden rounded-[22px] border border-cyan-300/20 bg-slate-950/80 shadow-[0_0_35px_rgba(52,245,255,0.12)] sm:w-40">
            <Image
              src="/sendiri.png"
              alt="Ahmad Dzulfikar As Shavy"
              fill
              sizes="(min-width: 640px) 160px, 128px"
              className="object-cover object-[center_24%]"
              priority
            />
            <div className="absolute inset-0 rounded-[22px] bg-gradient-to-t from-slate-950/38 via-transparent to-cyan-300/5" />
            <div className="absolute inset-3 rounded-[18px] border border-cyan-300/18" />
            <div className="absolute bottom-3 left-3 rounded-full border border-cyan-300/20 bg-slate-950/65 px-2.5 py-1 font-mono text-[10px] text-cyan-100 backdrop-blur">
              ADS
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-orange-200/80">Cyber Observatory</p>
            <h2 className="mt-2 font-heading text-3xl leading-tight text-white">Packet Trace Portfolio</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{profile.summary}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {profile.focusAreas.map((focus) => (
            <div key={focus} className="rounded-2xl border border-slate-700/70 bg-slate-950/45 px-4 py-3">
              <p className="font-mono text-[11px] leading-5 text-slate-300">{focus}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[20px] border border-cyan-300/15 bg-[#030811]/80 p-4 font-mono text-xs">
          <div className="mb-3 flex items-center justify-between text-slate-500">
            <span>ops-console</span>
            <span className="flex items-center gap-1 text-cyan-200">
              <Radar size={13} />
              live
            </span>
          </div>
          <div className="space-y-2">
            {profile.terminalLogs.map((log) => (
              <p key={log} className="text-slate-300">
                <span className="text-cyan-300">&gt;</span> {log}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-orange-300/15 bg-orange-300/5 px-4 py-3 text-sm text-orange-100">
          <ShieldCheck size={18} />
          <span>Secure backend builder with CTF-driven vulnerability intuition.</span>
        </div>
      </motion.div>
    </section>
  );
}
