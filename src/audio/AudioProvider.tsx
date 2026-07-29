import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

export type TarotSound =
  | "tap"
  | "shuffle"
  | "draw"
  | "flip"
  | "reveal";

interface TarotAudioValue {
  isMuted: boolean;
  toggleMuted: () => void;
  playSound: (sound: TarotSound) => void;
}

interface AudioProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "tarot-audio-muted-v1";
const MASTER_VOLUME = 0.72;

const TarotAudioContext = createContext<TarotAudioValue | null>(
  null,
);

function readInitialMuted(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function createTone(
  context: AudioContext,
  destination: AudioNode,
  options: {
    start: number;
    end?: number;
    duration: number;
    volume: number;
    delay?: number;
    type?: OscillatorType;
  },
): void {
  const startAt = context.currentTime + (options.delay ?? 0);
  const endAt = startAt + options.duration;
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = options.type ?? "sine";
  oscillator.frequency.setValueAtTime(options.start, startAt);

  if (options.end) {
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(1, options.end),
      endAt,
    );
  }

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.0001, options.volume),
    startAt + Math.min(0.025, options.duration / 3),
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, endAt);

  oscillator.connect(gain);
  gain.connect(destination);

  oscillator.start(startAt);
  oscillator.stop(endAt + 0.03);
}

function createNoiseBurst(
  context: AudioContext,
  destination: AudioNode,
  options: {
    duration: number;
    volume: number;
    delay?: number;
    frequency?: number;
    type?: BiquadFilterType;
  },
): void {
  const duration = Math.max(0.02, options.duration);
  const buffer = context.createBuffer(
    1,
    Math.ceil(context.sampleRate * duration),
    context.sampleRate,
  );
  const data = buffer.getChannelData(0);

  for (let index = 0; index < data.length; index += 1) {
    const envelope = 1 - index / data.length;
    data[index] = (Math.random() * 2 - 1) * envelope;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  const startAt = context.currentTime + (options.delay ?? 0);
  const endAt = startAt + duration;

  source.buffer = buffer;
  filter.type = options.type ?? "bandpass";
  filter.frequency.setValueAtTime(
    options.frequency ?? 1_100,
    startAt,
  );
  filter.Q.setValueAtTime(0.75, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.0001, options.volume),
    startAt + 0.008,
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, endAt);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(destination);

  source.start(startAt);
  source.stop(endAt + 0.02);
}

function synthesizeSound(
  context: AudioContext,
  destination: AudioNode,
  sound: TarotSound,
): void {
  switch (sound) {
    case "tap":
      createTone(context, destination, {
        start: 430,
        end: 540,
        duration: 0.065,
        volume: 0.045,
        type: "triangle",
      });
      break;

    case "shuffle":
      for (let index = 0; index < 11; index += 1) {
        createNoiseBurst(context, destination, {
          duration: 0.055,
          volume: 0.025 + (index % 3) * 0.004,
          delay: index * 0.062,
          frequency: 850 + (index % 4) * 170,
        });

        createTone(context, destination, {
          start: 125 + (index % 3) * 12,
          end: 105,
          duration: 0.045,
          volume: 0.012,
          delay: index * 0.062,
          type: "sine",
        });
      }
      break;

    case "draw":
      createNoiseBurst(context, destination, {
        duration: 0.13,
        volume: 0.035,
        frequency: 1_450,
        type: "highpass",
      });
      createTone(context, destination, {
        start: 380,
        end: 620,
        duration: 0.22,
        volume: 0.055,
        delay: 0.035,
        type: "triangle",
      });
      break;

    case "flip":
      createNoiseBurst(context, destination, {
        duration: 0.18,
        volume: 0.042,
        frequency: 1_750,
        type: "bandpass",
      });
      createTone(context, destination, {
        start: 520,
        end: 820,
        duration: 0.32,
        volume: 0.065,
        delay: 0.055,
        type: "sine",
      });
      createTone(context, destination, {
        start: 1_040,
        end: 780,
        duration: 0.24,
        volume: 0.026,
        delay: 0.08,
        type: "sine",
      });
      break;

    case "reveal":
      [392, 523.25, 659.25, 783.99].forEach(
        (frequency, index) => {
          createTone(context, destination, {
            start: frequency,
            end: frequency * 1.015,
            duration: 0.65,
            volume: 0.048,
            delay: index * 0.11,
            type: index % 2 === 0 ? "sine" : "triangle",
          });
        },
      );
      break;
  }
}

export function AudioProvider({
  children,
}: AudioProviderProps) {
  const [isMuted, setIsMuted] = useState(readInitialMuted);
  const nativeContextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === "undefined") {
      return null;
    }

    if (nativeContextRef.current && masterGainRef.current) {
      return {
        context: nativeContextRef.current,
        master: masterGainRef.current,
      };
    }

    const AudioContextConstructor =
      window.AudioContext ??
      (
        window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextConstructor) {
      return null;
    }

    const context = new AudioContextConstructor();
    const master = context.createGain();

    master.gain.setValueAtTime(
      isMuted ? 0 : MASTER_VOLUME,
      context.currentTime,
    );
    master.connect(context.destination);

    nativeContextRef.current = context;
    masterGainRef.current = master;

    return { context, master };
  }, [isMuted]);

  const playSound = useCallback(
    (sound: TarotSound) => {
      if (isMuted) {
        return;
      }

      const audio = ensureAudioContext();

      if (!audio) {
        return;
      }

      const play = () => {
        synthesizeSound(
          audio.context,
          audio.master,
          sound,
        );
      };

      if (audio.context.state === "suspended") {
        void audio.context
          .resume()
          .then(play)
          .catch(() => undefined);
      } else {
        play();
      }
    },
    [ensureAudioContext, isMuted],
  );

  const toggleMuted = useCallback(() => {
    setIsMuted((current) => !current);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        String(isMuted),
      );
    } catch {
      // Trình duyệt có thể chặn localStorage.
    }

    const context = nativeContextRef.current;
    const master = masterGainRef.current;

    if (context && master) {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(
        isMuted ? 0 : MASTER_VOLUME,
        context.currentTime,
        0.025,
      );
    }
  }, [isMuted]);

  useEffect(() => {
    const handleButtonClick = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const button = target.closest<HTMLButtonElement>(
        "button",
      );

      if (!button || button.disabled) {
        return;
      }

      const requestedSound = button.dataset.sound;

      if (requestedSound === "none") {
        return;
      }

      const allowedSounds: TarotSound[] = [
        "tap",
        "shuffle",
        "draw",
        "flip",
        "reveal",
      ];

      const sound = allowedSounds.includes(
        requestedSound as TarotSound,
      )
        ? (requestedSound as TarotSound)
        : "tap";

      playSound(sound);
    };

    document.addEventListener(
      "click",
      handleButtonClick,
      true,
    );

    return () => {
      document.removeEventListener(
        "click",
        handleButtonClick,
        true,
      );
    };
  }, [playSound]);

  useEffect(
    () => () => {
      const context = nativeContextRef.current;

      if (context && context.state !== "closed") {
        void context.close();
      }
    },
    [],
  );

  const value = useMemo<TarotAudioValue>(
    () => ({
      isMuted,
      toggleMuted,
      playSound,
    }),
    [isMuted, toggleMuted, playSound],
  );

  return (
    <TarotAudioContext.Provider value={value}>
      {children}
    </TarotAudioContext.Provider>
  );
}

export function useTarotAudio(): TarotAudioValue {
  const value = useContext(TarotAudioContext);

  if (!value) {
    throw new Error(
      "useTarotAudio phải được dùng bên trong AudioProvider.",
    );
  }

  return value;
}
