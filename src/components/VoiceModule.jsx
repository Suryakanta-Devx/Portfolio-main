import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Volume2, VolumeX } from "lucide-react";
import { useVoiceModule } from "../hooks/useVoiceModule";

/** Floating Web Speech Voice Module with status readout, voice selector, and [data-desc] hover narration. */
export default function VoiceModule({ ready = true }) {
  const {
    supported,
    voices,
    activeVoice,
    status,
    enabled,
    activeSource,
    speak,
    cancel,
    setEnabled,
    setSelectedVoice,
  } = useVoiceModule();

  const [expanded, setExpanded] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 768
  );
  const lastHoveredRef = useRef(null);
  const activeSourceRef = useRef(activeSource);

  useEffect(() => {
    activeSourceRef.current = activeSource;
  }, [activeSource]);

  // Trigger speech on hover over any element carrying data-desc when enabled.
  useEffect(() => {
    if (!supported || !enabled) {
      lastHoveredRef.current = null;
      return undefined;
    }

    const handleMouseMove = (e) => {
      if (!(e.target instanceof Element)) return;
      const target = e.target.closest("[data-desc]");

      if (target) {
        if (target !== lastHoveredRef.current) {
          lastHoveredRef.current = target;
          if (activeSourceRef.current === "intro") return;
          const desc = target.getAttribute("data-desc");
          if (desc) {
            speak(desc, { source: "hover", pitch: 1.1, rate: 0.9 });
          }
        }
      } else if (lastHoveredRef.current !== null) {
        lastHoveredRef.current = null;
        if (activeSourceRef.current === "hover") {
          cancel();
        }
      }
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [supported, enabled, speak, cancel]);

  if (!ready) return null;

  const handleToggle = () => {
    if (!supported) return;
    if (enabled) {
      setEnabled(false);
      return;
    }
    setEnabled(true);
    speak("Voice module active. Systems nominal.", {
      source: "system",
      pitch: 1.1,
      rate: 0.9,
    });
  };

  if (!expanded) {
    return (
      <aside
        aria-label="Voice module controls"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090b08]/95 p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        <button
          type="button"
          onClick={handleToggle}
          disabled={!supported}
          aria-pressed={enabled}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
            !supported
              ? "cursor-not-allowed text-white/40"
              : enabled
                ? "bg-lime text-black hover:bg-white"
                : "text-white/75 hover:text-white"
          }`}
        >
          {enabled && supported ? <Volume2 size={13} /> : <VolumeX size={13} />}
          <span>VOICE: {!supported ? "OFFLINE" : enabled ? "ON" : "OFF"}</span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Expand voice module"
          className="grid size-7 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <ChevronUp size={14} />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Voice module controls"
      className="fixed bottom-4 right-4 z-40 w-64 rounded-2xl border border-white/15 bg-[#090b08]/95 p-3.5 shadow-[0_20px_48px_rgba(0,0,0,0.85)] backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            VOICE MODULE:
          </p>
          <div
            id="voice-status"
            className={`mt-0.5 truncate text-xs font-semibold ${
              supported ? "text-lime" : "text-red-400"
            }`}
            title={activeVoice ? activeVoice.name : status}
          >
            {status}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(false)}
          aria-label="Minimize voice module"
          className="grid size-6 shrink-0 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
        >
          <ChevronDown size={14} />
        </button>
      </div>

      {supported && voices.length > 0 && (
        <select
          aria-label="Select voice"
          value={activeVoice?.voiceURI || ""}
          onChange={(e) => {
            setSelectedVoice(e.target.value);
            if (enabled) {
              speak("Voice profile updated.", {
                source: "system",
                pitch: 1.1,
                rate: 0.9,
              });
            }
          }}
          className="mt-2.5 w-full rounded-lg border border-white/15 bg-black/80 px-2.5 py-1.5 text-[11px] text-white/85 outline-none transition focus:border-lime"
        >
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name} ({v.lang})
            </option>
          ))}
        </select>
      )}

      <button
        type="button"
        onClick={handleToggle}
        disabled={!supported}
        aria-pressed={enabled}
        className={`mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wider transition ${
          !supported
            ? "cursor-not-allowed border border-white/10 bg-white/5 text-white/40"
            : enabled
              ? "bg-lime text-black hover:bg-white"
              : "border border-white/20 bg-white/[0.04] text-white/80 hover:border-lime/50 hover:text-white"
        }`}
      >
        {enabled && supported ? <Volume2 size={14} /> : <VolumeX size={14} />}
        <span>VOICE: {!supported ? "OFFLINE" : enabled ? "ON" : "OFF"}</span>
      </button>
    </aside>
  );
}
