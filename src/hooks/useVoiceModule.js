import { useCallback, useEffect, useSyncExternalStore } from "react";

const PREFERRED_VOICE_NAMES = ["Google UK English Female", "Microsoft Hazel"];

/** Selects a system voice following the Voice Module preference hierarchy. */
export function pickPreferredVoice(voices) {
  if (!voices || voices.length === 0) return null;

  for (const exactName of PREFERRED_VOICE_NAMES) {
    const exactMatch = voices.find((v) => v.name === exactName);
    if (exactMatch) return exactMatch;
  }

  return (
    voices.find((v) => v.name.startsWith("Microsoft Hazel")) ||
    voices.find((v) => v.lang === "en-GB" && v.name.includes("Female")) ||
    voices.find((v) => v.lang === "en-GB") ||
    voices[0]
  );
}

const listeners = new Set();
let initialized = false;
let voicesList = [];
let selectedVoiceURI = null;
let enabled = true;
let activeSource = null;

function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function computeStatus() {
  if (!isSpeechSupported()) return "OFFLINE";
  if (!initialized) return "Initializing...";

  const voice = getResolvedVoice();
  if (voice) {
    const shortName =
      voice.name.length > 15 ? `${voice.name.slice(0, 15)}...` : voice.name;
    return `ACTIVE: ${shortName}`;
  }
  return "DEFAULT VOICE";
}

function getResolvedVoice() {
  if (!voicesList.length) return null;
  if (selectedVoiceURI) {
    const chosen = voicesList.find((v) => v.voiceURI === selectedVoiceURI);
    if (chosen) return chosen;
  }
  return pickPreferredVoice(voicesList);
}

let cachedSnapshot = {
  supported: isSpeechSupported(),
  voices: voicesList,
  activeVoice: null,
  status: computeStatus(),
  enabled,
  activeSource,
};

function rebuildSnapshot() {
  const activeVoice = getResolvedVoice();
  cachedSnapshot = {
    supported: isSpeechSupported(),
    voices: voicesList,
    activeVoice,
    status: computeStatus(),
    enabled,
    activeSource,
  };
  listeners.forEach((fn) => fn());
}

let systemBound = false;
function bindSpeechSystem() {
  if (systemBound || !isSpeechSupported()) return;
  systemBound = true;

  const syncVoices = () => {
    const next = window.speechSynthesis.getVoices();
    if (next.length > 0) {
      voicesList = next;
      initialized = true;
      rebuildSnapshot();
    }
  };

  syncVoices();
  window.speechSynthesis.addEventListener("voiceschanged", syncVoices);

  // If the browser provides no async voice list, mark ready with DEFAULT VOICE.
  window.setTimeout(() => {
    if (!initialized) {
      voicesList = window.speechSynthesis.getVoices();
      initialized = true;
      rebuildSnapshot();
    }
  }, 350);
}

function subscribe(listener) {
  bindSpeechSystem();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return cachedSnapshot;
}

export function cancelSpeech() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore synth cancel errors on restricted environments.
  }
  if (activeSource !== null) {
    activeSource = null;
    rebuildSnapshot();
  }
}

export function speakText(text, options = {}) {
  if (!isSpeechSupported() || !text) return null;
  try {
    const synth = window.speechSynthesis;
    if (synth.speaking) synth.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    const voice = getResolvedVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = options.lang || "en-GB";
    }

    utter.pitch = options.pitch ?? 1.1;
    utter.rate = options.rate ?? 0.9;
    utter.volume = options.volume ?? 1.0;

    const source = options.source || "hover";
    activeSource = source;
    rebuildSnapshot();

    utter.onstart = (e) => {
      options.onStart?.(e);
    };
    utter.onboundary = (e) => {
      options.onBoundary?.(e);
    };
    utter.onend = (e) => {
      if (activeSource === source) {
        activeSource = null;
        rebuildSnapshot();
      }
      options.onEnd?.(e);
    };
    utter.onerror = (e) => {
      if (activeSource === source) {
        activeSource = null;
        rebuildSnapshot();
      }
      options.onError?.(e);
    };

    synth.speak(utter);
    return utter;
  } catch (err) {
    console.error("Speech Synthesis Fail: ", err);
    return null;
  }
}

export function useVoiceModule() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    bindSpeechSystem();
  }, []);

  const setEnabled = useCallback((next) => {
    const val = typeof next === "function" ? next(enabled) : Boolean(next);
    enabled = val;
    if (!val) {
      cancelSpeech();
    }
    rebuildSnapshot();
  }, []);

  const setSelectedVoice = useCallback((uri) => {
    selectedVoiceURI = uri || null;
    rebuildSnapshot();
  }, []);

  return {
    ...state,
    speak: speakText,
    cancel: cancelSpeech,
    setEnabled,
    setSelectedVoice,
  };
}
