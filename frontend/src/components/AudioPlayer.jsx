import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioPlayer() {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    // Start muted so browsers allow autoplay; user unmutes with the button.
    audio.play().catch(() => {});
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !muted;
    setMuted(next);
    audio.muted = next;
    if (!next) audio.play().catch(() => {});
  };

  return (
    <>
      <audio ref={audioRef} src="/music/get-after-it.mp3" loop muted={muted} preload="auto" />
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        onClick={toggle}
        aria-label={muted ? "Musik einschalten" : "Musik stummschalten"}
        data-testid="music-toggle-button"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-charcoal/90 backdrop-blur-md text-pearl pl-4 pr-5 py-3 rounded-full text-[10px] tracking-[0.2em] uppercase hover:bg-charcoal transition-colors"
      >
        {muted ? (
          <VolumeX className="w-4 h-4" strokeWidth={1.5} />
        ) : (
          <span className="flex items-end gap-[2px] h-4" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-[2px] bg-pearl rounded-full"
                animate={{ height: ["30%", "100%", "40%"] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
                style={{ height: "60%" }}
              />
            ))}
          </span>
        )}
        {muted ? "Ton an" : "Stumm"}
        {!muted && <Volume2 className="w-4 h-4" strokeWidth={1.5} />}
      </motion.button>
    </>
  );
}
