import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "../data/certificates";
import CertLightbox from "./CertLightbox";

const ease = [0.22, 1, 0.36, 1];
const issuers = [...new Set(certificates.map((c) => c.issuer))];

const categoryTabs = [
  { id: "all", label: "All" },
  { id: "awards", label: "Awards & Honors" },
  { id: "internships", label: "Internships & Offers" },
  { id: "tech", label: "Tech & AI / Web" },
  { id: "workshops", label: "Workshops & Civic" },
];

function Ticket({ cert, index, onOpen }) {
  const featured = cert.featured;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease, delay: (index % 3) * 0.06 }}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b] transition-colors duration-300 hover:border-lime/40 ${
        featured ? "md:col-span-2 xl:col-span-3" : ""
      }`}
    >
      {/* light that follows the mouse */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(212,255,58,0.08), transparent 60%)",
        }}
      />
      {/* lime line that draws on hover */}
      <span
        aria-hidden
        className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-lime transition-transform duration-700 group-hover:scale-x-100"
      />
      {/* big outlined number */}
      <span
        aria-hidden
        className={`pointer-events-none absolute right-5 top-3 select-none font-display font-black leading-none ${
          featured
            ? "text-6xl md:right-[calc(22rem+1.25rem)] md:text-8xl"
            : "text-5xl md:text-6xl"
        }`}
        style={{
          WebkitTextStroke: "1px rgba(255,255,255,0.08)",
          color: "transparent",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div
        className={`relative grid h-full ${
          featured
            ? "md:grid-cols-[minmax(0,1fr)_22rem]"
            : "grid-rows-[auto_1fr]"
        }`}
      >
        {featured ? (
          <>
            {/* featured info */}
            <div className="flex flex-col p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
                  {cert.issuer}
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/60">
                  {cert.tag}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-black uppercase leading-[1.05] md:text-5xl">
                {cert.short}
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-white/55">{cert.title}</p>

              {cert.skills.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills covered">
                  {cert.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/70"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}

              <button
                type="button"
                onClick={() => onOpen(cert)}
                className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white/90 transition hover:border-lime hover:bg-lime hover:text-black md:mt-auto"
              >
                View award <ArrowUpRight size={14} />
              </button>
            </div>

            {/* featured stub */}
            <div className="relative border-t border-dashed border-white/20 bg-white/[0.02] p-5 md:border-l md:border-t-0">
              <span
                aria-hidden
                className="absolute -left-3 -top-3 size-6 rounded-full border border-white/10 bg-black"
              />
              <span
                aria-hidden
                className="absolute -right-3 -top-3 size-6 rounded-full border border-white/10 bg-black md:-bottom-3 md:-left-3 md:right-auto md:top-auto"
              />

              <button
                type="button"
                onClick={() => onOpen(cert)}
                aria-label={`Open certificate: ${cert.title}`}
                className="block w-full overflow-hidden rounded-lg border border-white/10 bg-black/40"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
              </button>

              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-white/40">
                    Issued
                  </dt>
                  <dd className="mt-1 text-sm text-white/85">{cert.date}</dd>
                </div>
              </dl>
            </div>
          </>
        ) : (
          <>
            {/* compact thumbnail header */}
            <div className="relative border-b border-dashed border-white/15 bg-white/[0.02] p-4">
              <button
                type="button"
                onClick={() => onOpen(cert)}
                aria-label={`Open ${cert.title}`}
                className="block w-full overflow-hidden rounded-lg border border-white/10 bg-black/40"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className={`aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105 ${
                    cert.isPhoto ? "object-[center_22%]" : "object-top"
                  }`}
                />
              </button>
            </div>

            {/* card body */}
            <div className="flex flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
                  {cert.issuer}
                </span>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/60">
                  {cert.tag}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-black uppercase leading-[1.1]">
                {cert.short}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">{cert.title}</p>

              <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-white/40">
                    Date
                  </dt>
                  <dd className="mt-0.5 text-white/80">{cert.date}</dd>
                </div>
                {cert.valid && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/40">
                      Validity
                    </dt>
                    <dd className="mt-0.5 text-white/80">{cert.valid}</dd>
                  </div>
                )}
                {cert.id && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/40">
                      ID
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11px] text-white/70">
                      {cert.id}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                <button
                  type="button"
                  onClick={() => onOpen(cert)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs text-white/90 transition hover:border-lime hover:bg-lime hover:text-black"
                >
                  View {cert.isPhoto ? "photo" : "certificate"} <ArrowUpRight size={13} />
                </button>
                {cert.verify && (
                  <a
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-lime transition hover:text-white"
                  >
                    Verify <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </motion.li>
  );
}

export default function Certificates() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  const visible =
    filter === "all"
      ? certificates
      : certificates.filter((c) => c.category === filter);

  const countFor = (id) =>
    id === "all"
      ? certificates.length
      : certificates.filter((c) => c.category === id).length;

  return (
    <section id="certificates" className="mt-28 px-[3vw] md:mt-44">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease }}
          className="font-display text-[12vw] font-black uppercase leading-[0.95] md:text-[6vw]"
        >
          <span className="silver-text">Awards &amp;</span>{" "}
          <span className="font-serif font-normal normal-case italic text-white/80">
            certificates
          </span>
        </motion.h2>

        <div className="max-w-lg">
          <p className="text-sm leading-relaxed text-white/60">
            <span className="font-semibold text-lime">
              {String(certificates.length).padStart(2, "0")}
            </span>{" "}
            awards, project honors and verified certificates across robotics,
            AI/ML, web development and workshops. Open any card to view full size.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Issued by">
            {issuers.map((i) => (
              <li
                key={i}
                className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/60"
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="mt-10 flex flex-wrap gap-2.5 md:mt-12"
        role="tablist"
        aria-label="Filter awards and certificates"
      >
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={`rounded-full border px-4 py-2 text-xs transition md:px-5 md:text-sm ${
              filter === tab.id
                ? "border-lime bg-lime font-medium text-black"
                : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
            }`}
          >
            {tab.label}{" "}
            <span className={filter === tab.id ? "text-black/70" : "text-white/40"}>
              ({countFor(tab.id)})
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((c, i) => (
          <Ticket key={c.image} cert={c} index={i} onOpen={setOpen} />
        ))}
      </ul>

      <AnimatePresence>
        {open && <CertLightbox item={open} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
