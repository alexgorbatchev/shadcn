// src/hooks/useMediaDuration.ts
import { useEffect, useState } from "react";
function useMediaDuration(mediaRef, src, durationMs) {
  const [metadata, setMetadata] = useState({
    src
  });
  useEffect(() => {
    const media = mediaRef.current;
    if (!media || media.readyState < HTMLMediaElement.HAVE_METADATA)
      return;
    if (Number.isFinite(media.duration) && media.duration >= 0) {
      setMetadata({ src, duration: media.duration });
    }
  }, [mediaRef, src]);
  const fallbackDuration = durationMs !== undefined && Number.isFinite(durationMs) ? Math.max(0, durationMs / 1000) : undefined;
  return {
    duration: metadata.src === src ? metadata.duration ?? fallbackDuration : fallbackDuration,
    setDurationFromMetadata: (duration) => {
      if (Number.isFinite(duration) && duration >= 0) {
        setMetadata({ src, duration });
      }
    }
  };
}

export { useMediaDuration };
