import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Flower2 } from "lucide-react";
import { learningActivities, builderBatches } from "../data/builderBatches";
import BadgeSvg from "./BadgeSvg";
import { ButterflyBackdrop, FlowerBackdrop } from "./PatternBackdrop";

const ease = [0.22, 1, 0.36, 1];

const tabs = [
  { id: "all", label: "All" },
  { id: "solutions", label: "Solutions & AI" },
  { id: "android", label: "Android & Dev" },
  { id: "gdg", label: "GDG & Community" },
];

function ButterflyIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 12c-2-5-8-7-9-3s2 6 5 7c-2 1-4 4-2 6s5 0 6-4c1 4 4 6 6 4s0-5-2-6c3-1 6-3 5-7s-7-2-9 3z" />
      <path d="M12 6v12" />
    </svg>
  );
}

function LearningCore({ pattern }) {
  return (
    <div
      className={`relative mx-auto max-w-4xl border border-lime/25 bg-[#090b08]/90 p-5 backdrop-blur md:p-7 ${
        pattern === "flower"
          ? "rounded-[2.75rem]"
          : "rounded-t-[2.75rem] rounded-b-[1.5rem]"
      }`}
    >
      {/* Antennae crest in butterfly mode */}
      {pattern === "butterfly" && (
        <svg
          viewBox="0 0 200 44"
          aria-hidden="true"
          className="mx-auto -mt-10 mb-2 hidden h-10 w-44 text-lime md:block"
          fill="none"
        >
          <path d="M100 42 C92 20, 65 8, 36 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M100 42 C108 20, 135 8, 164 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="8" r="3.5" fill="currentColor" />
          <circle cx="166" cy="8" r="3.5" fill="currentColor" />
          <circle cx="100" cy="40" r="4" fill="#22d3ee" />
        </svg>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2 text-center">
        <span className="grid size-8 place-items-center rounded-full border border-lime/30 bg-lime/10 text-lime">
          <BookOpen size={15} aria-hidden />
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
          Learning Core · {String(learningActivities.length).padStart(2, "0")}
        </p>
      </div>
      <h3 className="mt-1 text-center font-display text-base font-black uppercase text-white md:text-lg">
        Completed Learning Activities across Google&apos;s developer ecosystem
      </h3>

      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {learningActivities.map((item, idx) => (
          <li
            key={item.title}
            className={`flex items-center gap-4 border border-white/10 bg-black/70 p-4 transition hover:border-lime/45 ${
              idx === 0
                ? "rounded-[2rem_0.75rem_2rem_0.75rem]"
                : "rounded-[0.75rem_2rem_0.75rem_2rem]"
            }`}
          >
            <BadgeSvg
              src={item.badgeSrc}
              clipCircle={item.badgeClipCircle}
              type={item.badgeType}
              className="size-16 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider text-white/45">
                <span className="text-lime">{item.platform}</span>
                <span>·</span>
                <span>{item.date}</span>
              </div>
              <h4 className="mt-1 font-display text-sm font-black uppercase leading-snug text-white md:text-base">
                {item.title}
              </h4>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs text-lime transition hover:text-white"
              >
                Open learning activity <ArrowUpRight size={13} />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BatchCard({ item, index, shapeClass }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease, delay: (index % 4) * 0.04 }}
      className={`flex flex-col border border-white/15 bg-[#0b0b0b]/95 p-5 backdrop-blur transition hover:border-lime/50 ${shapeClass}`}
    >
      <div className="flex items-start gap-4">
        <BadgeSvg
          src={item.badgeSrc}
          clipCircle={item.badgeClipCircle}
          type={item.badgeType}
          className="size-16 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-lime">
            {item.date}
          </span>
          <h3 className="mt-2 font-display text-base font-black uppercase leading-snug text-white">
            {item.title}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-white/60">
        {item.description}
      </p>

      {item.links && item.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {item.links.map((l) => (
            <a
              key={l.url + l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/25 px-3 py-1.5 text-[11px] text-white/90 transition hover:border-lime hover:bg-lime hover:text-black"
            >
              {l.label} <ArrowUpRight size={12} />
            </a>
          ))}
        </div>
      )}
    </motion.li>
  );
}

function ButterflyWings({ items }) {
  const split = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, split);
  const rightItems = items.slice(split);

  const leftForeCount = Math.ceil(leftItems.length / 2);
  const rightForeCount = Math.ceil(rightItems.length / 2);

  return (
    <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_3.25rem_minmax(0,1fr)] lg:gap-4">
      {/* Left Forewing + Hindwing */}
      <ul className="flex flex-col gap-5" aria-label="Left butterfly wing">
        {leftItems.map((item, i) => {
          const isFore = i < leftForeCount;
          const shape = isFore
            ? "rounded-tl-[2.5rem] rounded-br-[2rem] rounded-tr-xl rounded-bl-xl border-cyan-400/20 lg:mr-1"
            : "rounded-bl-[2.5rem] rounded-tr-[2rem] rounded-tl-xl rounded-br-xl border-lime/20 lg:ml-10";
          return <BatchCard key={item.title + item.date} item={item} index={i} shapeClass={shape} />;
        })}
      </ul>

      {/* Central Butterfly Spine */}
      <div aria-hidden="true" className="hidden flex-col items-center py-6 lg:flex">
        <div className="size-4 rounded-full border-2 border-lime bg-cyan-400/40 shadow-[0_0_16px_rgba(198,255,0,0.6)]" />
        <div className="w-1 flex-1 rounded-full bg-gradient-to-b from-cyan-400/60 via-lime/70 to-emerald-400/30" />
        <div className="size-3 rounded-full bg-lime/70" />
        <div className="mt-1 h-8 w-0.5 rounded-full bg-gradient-to-b from-lime/60 to-transparent" />
      </div>

      {/* Right Forewing + Hindwing */}
      <ul className="flex flex-col gap-5" aria-label="Right butterfly wing">
        {rightItems.map((item, i) => {
          const isFore = i < rightForeCount;
          const shape = isFore
            ? "rounded-tr-[2.5rem] rounded-bl-[2rem] rounded-tl-xl rounded-br-xl border-lime/20 lg:ml-1"
            : "rounded-br-[2.5rem] rounded-tl-[2rem] rounded-tr-xl rounded-bl-xl border-cyan-400/20 lg:mr-10";
          return <BatchCard key={item.title + item.date} item={item} index={i} shapeClass={shape} />;
        })}
      </ul>
    </div>
  );
}

const petalShapes = [
  "rounded-[2.75rem_0.75rem_2.75rem_0.75rem] border-cyan-400/20",
  "rounded-t-[3rem] rounded-b-[1.5rem] border-lime/25 lg:-translate-y-4",
  "rounded-[0.75rem_2.75rem_0.75rem_2.75rem] border-emerald-400/20",
];

function FlowerPetals({ items }) {
  return (
    <ul
      className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      aria-label="Flower petal badges"
    >
      {items.map((item, i) => (
        <BatchCard
          key={item.title + item.date}
          item={item}
          index={i}
          shapeClass={petalShapes[i % 3]}
        />
      ))}
    </ul>
  );
}

export default function BuilderBatches() {
  const [filter, setFilter] = useState("all");
  const [pattern, setPattern] = useState("butterfly");

  const visible =
    filter === "all"
      ? builderBatches
      : builderBatches.filter((b) => b.category === filter);

  const countFor = (id) =>
    id === "all"
      ? builderBatches.length
      : builderBatches.filter((b) => b.category === id).length;

  return (
    <section id="builder-batches" className="mt-28 px-[3vw] md:mt-44">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease }}
          className="font-display text-[11vw] font-black leading-[0.95] md:text-[6vw]"
        >
          <span className="silver-text">Builder_</span>
          <span className="font-serif font-normal italic text-lime">
            BATCHES
          </span>
        </motion.h2>

        <p className="max-w-md text-sm leading-relaxed text-white/60">
          <span className="font-semibold text-lime">
            {String(learningActivities.length + builderBatches.length).padStart(2, "0")}
          </span>{" "}
          Google Developer Program badges, learning activities, solutions, and
          GDG community milestones.
        </p>
      </div>

      {/* Category tabs + Butterfly / Flower pattern switcher */}
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter Builder_BATCHES"
        >
          {tabs.map((tab) => (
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

        <div
          className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1"
          role="group"
          aria-label="Pattern view"
        >
          <button
            type="button"
            aria-pressed={pattern === "butterfly"}
            onClick={() => setPattern("butterfly")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition ${
              pattern === "butterfly"
                ? "bg-lime font-medium text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            <ButterflyIcon /> Butterfly
          </button>
          <button
            type="button"
            aria-pressed={pattern === "flower"}
            onClick={() => setPattern("flower")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition ${
              pattern === "flower"
                ? "bg-lime font-medium text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Flower2 size={14} aria-hidden /> Flower
          </button>
        </div>
      </div>

      {/* Butterfly / Flower showcase stage */}
      <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.015] p-5 md:p-10">
        {pattern === "butterfly" ? <ButterflyBackdrop /> : <FlowerBackdrop />}

        <div className="relative z-10">
          <LearningCore pattern={pattern} />
          {pattern === "butterfly" ? (
            <ButterflyWings items={visible} />
          ) : (
            <FlowerPetals items={visible} />
          )}
        </div>
      </div>
    </section>
  );
}
