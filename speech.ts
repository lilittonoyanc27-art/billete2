/**
 * Speech synthesis utility for Spanish text pronunciation with global mute support.
 */

let synth: SpeechSynthesis | null = null;
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  synth = window.speechSynthesis;
}

const STORAGE_KEY = 'pluscuamperfecto_is_muted';

let isMutedState = false;
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    isMutedState = JSON.parse(saved);
  }
} catch {
  isMutedState = false;
}

export function isAudioMuted(): boolean {
  return isMutedState;
}

export function setAudioMuted(muted: boolean): void {
  isMutedState = muted;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(muted));
  } catch {
    // ignore
  }
  if (muted && synth) {
    synth.cancel();
  }
}

export function toggleAudioMuted(): boolean {
  const next = !isMutedState;
  setAudioMuted(next);
  return next;
}

export function playSpanishAudio(text: string, onEnd?: () => void): boolean {
  if (isMutedState) {
    if (onEnd) onEnd();
    return false;
  }

  if (!synth) {
    if (onEnd) onEnd();
    return false;
  }

  try {
    synth.cancel(); // Stop any ongoing speech

    // Clean text from markdown or underscores
    const cleanText = text
      .replace(/[_*~`#]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) {
      if (onEnd) onEnd();
      return false;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9; // slightly slower for language learners

    // Try to find a Spanish voice
    const voices = synth.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es') || v.lang.includes('es-'));
    if (esVoice) {
      utterance.voice = esVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    synth.speak(utterance);
    return true;
  } catch (err) {
    console.warn('Speech synthesis error:', err);
    if (onEnd) onEnd();
    return false;
  }
}

export function stopSpanishAudio(): void {
  if (synth) {
    synth.cancel();
  }
}

