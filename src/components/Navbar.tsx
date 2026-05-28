"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const navItems = [
  { href: "/", label: "./home", id: "home", route: "/" },
  { href: "/#expertise", label: "./expertise", id: "expertise", route: "/" },
  { href: "/journey", label: "./journey", id: "journey", route: "/journey" },
  { href: "/projects", label: "./projects", id: "projects", route: "/projects" },
  { href: "/achievements", label: "./achievements", id: "achievements", route: "/achievements" },
  { href: "/#contact", label: "./contact", id: "contact", route: "/" },
];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const routeActive =
    pathname === "/" ? active : navItems.find((item) => item.route === pathname)?.id ?? "home";

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.12, 0.28, 0.5],
      },
    );

    ["home", "expertise", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-300/10 bg-[#06101b]/78 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-sm text-cyan-100"
          onClick={() => setOpen(false)}
        >
          <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(52,245,255,0.8)]" />
          <span className="text-cyan-200 transition-colors group-hover:text-white">{profile.brand}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`relative rounded-full px-3 py-2 font-mono text-xs transition-colors ${
                routeActive === item.id ? "text-cyan-100" : "text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-px rounded-full transition-opacity ${
                  routeActive === item.id ? "bg-cyan-300 opacity-100" : "opacity-0"
                }`}
              />
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-cyan-300/20 px-4 py-2 font-mono text-xs text-cyan-100 transition hover:border-cyan-200/50 hover:bg-cyan-300/10"
          >
            open_cv.sh
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/15 bg-slate-950/60 text-cyan-100 transition hover:border-cyan-300/40 lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-cyan-300/10 bg-[#06101b]/95 px-4 pb-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 pt-3">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-3 font-mono text-sm ${
                  routeActive === item.id
                    ? "bg-cyan-300/10 text-cyan-100"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
