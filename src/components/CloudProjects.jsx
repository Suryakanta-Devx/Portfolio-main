import { useState } from "react";
import { ArrowUpRight, Cloud, Flame, LayoutGrid, List, Sparkles } from "lucide-react";
import { cloudProjects } from "../data/projects";

const typeMeta = {
  "Google Cloud": {
    Icon: Cloud,
    badge: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },
  Firebase: {
    Icon: Flame,
    badge: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
  "AI Studio": {
    Icon: Sparkles,
    badge: "border-lime/40 bg-lime/10 text-lime",
  },
};

function CloudProjectItem({ item, view }) {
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
    <li className="flex flex-col rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 transition hover:border-lime/40">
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

/** Google Cloud, Firebase, and AI Studio console projects with Type filter and Grid/List toggle. */
export default function CloudProjects() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [view, setView] = useState("grid");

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

      {/* Type filter + Grid / List toggle */}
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
    </div>
  );
}
