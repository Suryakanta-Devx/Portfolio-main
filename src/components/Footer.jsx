import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { contact, navLinks } from "../data/content";
import SocialLinks from "./SocialIcons";

const ease = [0.22, 1, 0.36, 1];

function useIndiaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const get = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(get());
    const id = setInterval(() => setTime(get()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Footer() {
  const time = useIndiaTime();
  const links = navLinks.filter((l) => l.href !== "#home");

  return (
    <footer className="relative isolate mt-28 overflow-hidden border-t border-white/10 px-[3vw] pt-16 md:mt-44 md:pt-24">
      {/* soft lime glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[70%] -translate-x-1/2 rounded-full bg-lime/10 blur-3xl"
      />

      {/* call to action */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
        className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
      >
        <h2 className="font-display text-[11vw] font-black uppercase leading-[0.95] md:text-[5vw]">
          <span className="silver-text block pb-[0.08em]">Have an opportunity?</span>
          <span className="block pb-[0.08em] font-serif font-normal normal-case italic text-lime">
            Let's build something together.
          </span>
        </h2>

        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-lime px-6 py-3 text-sm font-medium text-black transition hover:bg-white"
          >
            Email me <ArrowUpRight size={14} />
          </a>
          <a
            href="/Suryakanta_RES.pdf"
            download="Suryakanta_RES.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3 text-sm text-white/90 transition hover:bg-white hover:text-black"
          >
            Resume <Download size={14} />
          </a>
        </div>
      </motion.div>

      {/* columns */}
      <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 md:mt-20 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-white/40">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {links.map((n) => (
              <li key={n.href} className="min-w-0">
                <a
                  href={n.href}
                  className="block truncate text-base text-white/80 transition hover:text-lime md:text-lg"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-white/40">Connect</p>
          <SocialLinks className="mt-4" />
          <a
            href={`mailto:${contact.email}`}
            className="mt-5 block break-all text-sm text-white/60 transition hover:text-lime"
          >
            {contact.email}
          </a>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-white/40">Based in</p>
          <p className="mt-4 text-lg text-white/80">{contact.location}</p>
          {time && (
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/60">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Local time {time} IST
            </p>
          )}
          <p className="mt-2 text-sm text-white/60">
            Open to Web Developer and AI/ML roles
          </p>
        </div>
      </div>

      {/* giant name, scales to the screen width */}
      <svg
        viewBox="0 0 1000 100"
        className="mt-14 block h-auto w-full md:mt-20"
        role="img"
        aria-label="Suryakanta Senapati"
      >
        <defs>
          <linearGradient id="foot-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#b9bfcb" />
            <stop offset="1" stopColor="#4b505c" />
          </linearGradient>
        </defs>
        <text
          x="20"
          y="82"
          fontSize="68"
          fontWeight="900"
          textLength="960"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#foot-face)"
          style={{ fontFamily: "'Archivo', 'Arial Black', sans-serif" }}
        >
          SURYAKANTA SENAPATI
        </text>
      </svg>

      {/* bottom bar */}
      <div className="mt-6 flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} Suryakanta Senapati. Built with React,
          Tailwind CSS and Framer Motion.
        </p>
        <a
          href="#home"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 transition hover:border-lime hover:bg-lime hover:text-black"
        >
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}