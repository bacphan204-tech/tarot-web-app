import { Volume2, VolumeX } from "lucide-react";
import { useTarotAudio } from "../../audio/AudioProvider";

export default function SoundToggle() {
  const { isMuted, toggleMuted } = useTarotAudio();

  return (
    <button
      type="button"
      data-sound="none"
      onClick={toggleMuted}
      aria-pressed={isMuted}
      aria-label={
        isMuted ? "Bật âm thanh" : "Tắt âm thanh"
      }
      title={isMuted ? "Bật âm thanh" : "Tắt âm thanh"}
      className="fixed bottom-4 right-4 z-[100] flex items-center gap-2 rounded-full border border-[#d9bc72]/25 bg-[#120b1c]/90 px-3.5 py-3 text-[#e8d087] shadow-[0_12px_35px_rgba(0,0,0,0.42)] backdrop-blur-xl transition hover:border-[#e7ce83]/45 hover:bg-[#1b1128] sm:px-4"
    >
      {isMuted ? (
        <VolumeX className="h-5 w-5" />
      ) : (
        <Volume2 className="h-5 w-5" />
      )}

      <span className="hidden text-xs font-semibold sm:inline">
        {isMuted ? "Bật âm thanh" : "Tắt âm thanh"}
      </span>
    </button>
  );
}
