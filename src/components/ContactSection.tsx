import { Mail, MapPin, Phone, RadioTower } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="glass-card ember-glow overflow-hidden rounded-[24px] p-6 text-center sm:p-10">
        <SectionHeading
          eyebrow="06 / contact"
          title="Let's Trace the Next Opportunity"
          description="Whether it is securing web applications, building reliable backend systems, or exploring cybersecurity challenges, I am open to meaningful collaboration and internship opportunities."
        />

        <p className="mx-auto max-w-xl font-mono text-sm text-slate-400">Send a signal through any of these channels.</p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-600/70 bg-slate-950/55 px-5 py-3 font-mono text-sm text-slate-100 transition hover:border-cyan-300/45 hover:bg-cyan-300/10"
            aria-label="Open GitHub profile"
          >
            <FaGithub className="h-[18px] w-[18px]" />
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/8 px-5 py-3 font-mono text-sm text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/14"
            aria-label="Open LinkedIn profile"
          >
            <FaLinkedin className="h-[18px] w-[18px]" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-mono text-sm font-semibold text-slate-950 transition hover:bg-orange-400"
            aria-label="Send email"
          >
            <Mail size={18} />
            Email
          </a>
        </div>

        <div className="mt-8 grid gap-3 border-t border-cyan-300/10 pt-6 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-700/65 bg-slate-950/35 p-4">
            <MapPin className="mb-3 text-cyan-200" size={18} />
            <p className="font-mono text-xs text-slate-500">location</p>
            <p className="mt-1 text-sm text-slate-200">{profile.location}</p>
          </div>
          <div className="rounded-2xl border border-slate-700/65 bg-slate-950/35 p-4">
            <Phone className="mb-3 text-orange-200" size={18} />
            <p className="font-mono text-xs text-slate-500">phone</p>
            <p className="mt-1 text-sm text-slate-200">{profile.phone}</p>
          </div>
          <div className="rounded-2xl border border-slate-700/65 bg-slate-950/35 p-4">
            <RadioTower className="mb-3 text-teal-200" size={18} />
            <p className="font-mono text-xs text-slate-500">signal</p>
            <p className="mt-1 break-words text-sm text-slate-200">{profile.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
