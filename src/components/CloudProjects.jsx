import { useState } from "react";
import { ArrowUpRight, Cloud, Flame, LayoutGrid, List, Sparkles } from "lucide-react";
import { cloudProjects } from "../data/projects";
import { CloudBackdrop } from "./PatternBackdrop";

const typeMeta = {
  "Google Cloud": {
    Icon: Cloud,
    badge: "border-sky-400/30 bg-sky-400/10 text-sky-300",
    hover: "hover:border-sky-400/50",
  },
  Firebase: {
    Icon: Flame,
    badge: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    hover: "hover:border-amber-400/50",
  },
  "AI Studio": {
    Icon: Sparkles,
    badge: "border-lime/40 bg-lime/10 text-lime",
    hover: "hover:border-lime/55",
  },
};

function CloudProjectItem({ item, view, className = "" }) {
  const meta = typeMeta[item.type] || typeMeta["Google Cloud"];
  const Icon = meta.Icon;

  if (view === "list") {
    return (
      <li className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#0b0b0b] px-5 py-4 transition hover:border-lime/40 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${meta.badge}`}
            >
              <Icon size={11} aria-hidden />
              {item.type}
            </span>
            <h4 className="truncate font-display text-base font-bold uppercase tracking-wide text-white md:text-lg">
              {item.title}
            </h4>
          </div>
          <p className="mt-1 truncate font-mono text-xs text-white/45">
            {item.projectId}
          </p>
        </div>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs text-white/90 transition hover:border-lime hover:bg-lime hover:text-black"
        >
          {item.cta} <ArrowUpRight size={13} />
        </a>
      </li>
    );
  }

  return (
    <li
      className={`flex flex-col border border-white/15 bg-[#0b0b0b]/95 p-5 backdrop-blur transition ${meta.hover} ${
        className || "rounded-2xl"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${meta.badge}`}
        >
          <Icon size={11} aria-hidden />
          {item.type}
        </span>
      </div>

      <h4 className="mt-4 font-display text-lg font-black uppercase leading-snug text-white">
        {item.title}
      </h4>
      <p className="mt-1.5 break-all font-mono text-xs text-white/45">
        {item.projectId}
      </p>

      <div className="mt-auto pt-5">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs text-white/90 transition hover:border-lime hover:bg-lime hover:text-black"
        >
          {item.cta} <ArrowUpRight size={13} />
        </a>
      </div>
    </li>
  );
}

/** Splits cloud ecosystem projects into Left, Center Summit, and Right cumulus lobes. */
function buildCloudDomes(items) {
  const gcp = items.filter((i) => i.type === "Google Cloud");
  const fb = items.filter((i) => i.type === "Firebase");
  const ai = items.filter((i) => i.type === "AI Studio");

  // Full mixed showcase: 4 Cloud left, 2 AI Studio + 3 Cloud center peak, 4 Firebase right.
  if (gcp.length > 0 && fb.length > 0 && ai.length > 0) {
    return {
      left: gcp.slice(0, 4),
      center: [...ai, ...gcp.slice(4)],
      right: fb,
    };
  }

  const centerCount = Math.max(1, Math.ceil(items.length * 0.42));
  const rem = items.length - centerCount;
  const leftCount = Math.ceil(rem / 2);
  const rightCount = rem - leftCount;

  return {
    left: items.slice(0, leftCount),
    center: items.slice(leftCount, leftCount + centerCount),
    right: items.slice(leftCount + centerCount, leftCount + centerCount + rightCount),
  };
}

function getLobeCardShape(index, total, lobe) {
  const isTop = index === 0;
  const isBottom = index === total - 1;
  if (lobe === "center") {
    if (isTop) return "rounded-t-[2.75rem] rounded-b-2xl border-lime/30 shadow-[0_0_28px_rgba(198,255,0,0.08)]";
    if (isBottom) return "rounded-t-2xl rounded-b-[2rem] border-b-sky-400/35";
    return "rounded-[1.75rem]";
  }
  if (lobe === "left") {
    if (isTop) return "rounded-tl-[2.75rem] rounded-tr-[2rem] rounded-b-2xl border-sky-400/25";
    if (isBottom) return "rounded-t-2xl rounded-bl-[2.25rem] rounded-br-xl border-b-sky-400/35";
    return "rounded-[1.75rem]";
  }
  if (isTop) return "rounded-tr-[2.75rem] rounded-tl-[2rem] rounded-b-2xl border-amber-400/25";
  if (isBottom) return "rounded-t-2xl rounded-br-[2.25rem] rounded-bl-xl border-b-amber-400/35";
  return "rounded-[1.75rem]";
}

function CloudPatternStage({ items }) {
  const crown = (
    <div className="mx-auto max-w-2xl rounded-[2.5rem] border border-sky-400/25 bg-[#070a0e]/90 px-6 py-4 text-center backdrop-blur">
      <svg
        viewBox="0 0 180 34"
        aria-hidden="true"
        className="mx-auto -mt-8 mb-1.5 hidden h-8 w-40 md:block"
        fill="none"
      >
        <path
          d="M28 30 C16 30, 12 18, 24 14 C28 5, 44 4, 52 12 C62 2, 84 1, 90 12 C98 2, 118 3, 128 12 C136 5, 152 6, 156 15 C166 18, 162 30, 150 30 Z"
          stroke="#38bdf8"
          strokeWidth="1.8"
          fill="#091018"
        />
        <circle cx="90" cy="14" r="3" fill="#c6ff00" />
      </svg>
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.2em]">
        <span className="inline-flex items-center gap-1.5 text-sky-300">
          <Cloud size={13} aria-hidden /> Cloud
        </span>
        <span className="text-white/25">·</span>
        <span className="inline-flex items-center gap-1.5 text-amber-300">
          <Flame size={13} aria-hidden /> Firebase
        </span>
        <span className="text-white/25">·</span>
        <span className="inline-flex items-center gap-1.5 text-lime">
          <Sparkles size={13} aria-hidden /> AI Studio
        </span>
      </div>
    </div>
  );

  if (items.length <= 2) {
    return (
      <div className="relative mt-8 overflow-hidden rounded-[2.5rem] border border-sky-400/20 bg-gradient-to-b from-sky-950/15 via-[#070a0f]/95 to-black p-5 md:p-10">
        <CloudBackdrop />
        <div className="relative z-10">
          {crown}
          <ul className="mx-auto mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
            {items.map((item) => (
              <CloudProjectItem
                key={item.projectId}
                item={item}
                view="cloud"
                className="rounded-t-[2.5rem] rounded-b-[1.75rem] border-lime/25"
              />
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (items.length <= 4) {
    return (
      <div className="relative mt-8 overflow-hidden rounded-[2.5rem] border border-sky-400/20 bg-gradient-to-b from-sky-950/15 via-[#070a0f]/95 to-black p-5 md:p-10">
        <CloudBackdrop />
        <div className="relative z-10">
          {crown}
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, idx) => {
              const isPeak = idx === 1 || idx === 2;
              return (
                <CloudProjectItem
                  key={item.projectId}
                  item={item}
                  view="cloud"
                  className={
                    isPeak
                      ? "rounded-t-[2.5rem] rounded-b-[1.5rem] border-amber-400/25 lg:-translate-y-4"
                      : "rounded-[2rem_2rem_1.5rem_1.5rem] border-amber-400/20"
                  }
                />
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  const { left, center, right } = buildCloudDomes(items);

  return (
    <div className="relative mt-8 overflow-hidden rounded-[2.5rem] border border-sky-400/20 bg-gradient-to-b from-sky-950/15 via-[#070a0f]/95 to-black p-5 md:p-10">
      <CloudBackdrop />
      <div className="relative z-10">
        {crown}

        <div className="mt-8 grid items-start gap-5 lg:grid-cols-3">
          <ul className="flex flex-col gap-5 lg:mt-16" aria-label="Left cloud lobe">
            {left.map((item, i) => (
              <CloudProjectItem
                key={item.projectId}
                item={item}
                view="cloud"
                className={getLobeCardShape(i, left.length, "left")}
              />
            ))}
          </ul>

          <ul className="flex flex-col gap-5 lg:mt-0" aria-label="Center cloud summit">
            {center.map((item, i) => (
              <CloudProjectItem
                key={item.projectId}
                item={item}
                view="cloud"
                className={getLobeCardShape(i, center.length, "center")}
              />
            ))}
          </ul>

          <ul className="flex flex-col gap-5 lg:mt-16" aria-label="Right cloud lobe">
            {right.map((item, i) => (
              <CloudProjectItem
                key={item.projectId}
                item={item}
                view="cloud"
                className={getLobeCardShape(i, right.length, "right")}
              />
            ))}
          </ul>
        </div>

        {/* Cumulus Horizon Base */}
        <div
          aria-hidden="true"
          className="mx-auto mt-8 hidden h-1.5 w-4/5 rounded-full bg-gradient-to-r from-sky-400/20 via-lime/50 to-amber-400/20 lg:block"
        />
      </div>
    </div>
  );
}

/** Google Cloud, Firebase, and AI Studio console projects in a Cloud Pattern with Type filter and view toggle. */
export default function CloudProjects() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [view, setView] = useState("cloud");

  const types = ["all", ...new Set(cloudProjects.map((p) => p.type))];
  const visible =
    typeFilter === "all"
      ? cloudProjects
      : cloudProjects.filter((p) => p.type === typeFilter);

  const countFor = (t) =>
    t === "all"
      ? cloudProjects.length
      : cloudProjects.filter((p) => p.type === t).length;

  return (
    <div id="cloud-projects" className="mt-24 border-t border-white/10 pt-16 md:mt-32 md:pt-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
            Google Developer Ecosystem
          </p>
          <h3 className="mt-2 font-display text-3xl font-black uppercase leading-none md:text-5xl">
            <span className="silver-text">Cloud, Firebase</span>{" "}
            <span className="font-serif font-normal normal-case italic text-white/80">
              &amp; AI Studio
            </span>
          </h3>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/60">
          <span className="font-semibold text-lime">
            {String(cloudProjects.length).padStart(2, "0")}
          </span>{" "}
          console projects across Google Cloud, Firebase, and Google AI Studio.
        </p>
      </div>

      {/* Type filter + Cloud / Grid / List toggle */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by platform type">
          <span className="mr-1 text-xs uppercase tracking-wider text-white/45">
            Type
          </span>
          {types.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={typeFilter === t}
              onClick={() => setTypeFilter(t)}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${
                typeFilter === t
                  ? "border-lime bg-lime font-medium text-black"
                  : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
              }`}
            >
              {t === "all" ? "All" : t}{" "}
              <span className={typeFilter === t ? "text-black/70" : "text-white/40"}>
                ({countFor(t)})
              </span>
            </button>
          ))}
        </div>

        <div
          className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1"
          role="group"
          aria-label="Layout view"
        >
          <button
            type="button"
            aria-pressed={view === "cloud"}
            onClick={() => setView("cloud")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition ${
              view === "cloud"
                ? "bg-lime font-medium text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Cloud size={13} aria-hidden /> Cloud
          </button>
          <button
            type="button"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition ${
              view === "grid"
                ? "bg-lime font-medium text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            <LayoutGrid size={13} aria-hidden /> Grid
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition ${
              view === "list"
                ? "bg-lime font-medium text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            <List size={13} aria-hidden /> List
          </button>
        </div>
      </div>

      {view === "cloud" ? (
        <CloudPatternStage items={visible} />
      ) : (
        <ul
          className={
            view === "grid"
              ? "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "mt-8 flex flex-col gap-3"
          }
        >
          {visible.map((item) => (
            <CloudProjectItem key={item.projectId} item={item} view={view} />
          ))}
        </ul>
      )}
    </div>
  );
}
