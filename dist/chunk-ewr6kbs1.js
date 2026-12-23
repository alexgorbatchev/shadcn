import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  useMediaDuration
} from "./chunk-paeyt5gz.js";
import {
  field,
  mono
} from "./chunk-fgmcbtyt.js";
import {
  formatMediaDuration
} from "./chunk-paecwede.js";

// src/components/assistant-ui/elements/VideoPlayer.tsx
import { useRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function VideoPlayer2({
  src,
  poster,
  title,
  ratio = "16:9",
  durationMs,
  ...props
}) {
  const videoRef = useRef(null);
  const { duration, setDurationFromMetadata } = useMediaDuration(videoRef, src, durationMs);
  const ratioClassName = ratio === "1:1" ? "aspect-square" : ratio === "4:3" ? "aspect-[4/3]" : ratio === "16:9" ? "aspect-video" : ratio === "9:16" ? "aspect-[9/16]" : undefined;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "VideoPlayer",
    "data-slot": "video-player",
    className: cn2("flex w-full max-w-xl flex-col gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        className: cn2(field, "overflow-hidden rounded-md", ratioClassName),
        children: /* @__PURE__ */ jsx("video", {
          ref: videoRef,
          src,
          poster,
          controls: true,
          playsInline: true,
          preload: "metadata",
          "aria-label": title ?? "Video",
          className: cn2("block max-w-full", ratio !== "auto" && "h-full w-full object-contain"),
          onLoadedMetadata: (event) => {
            setDurationFromMetadata(event.currentTarget.duration);
          }
        })
      }),
      (title || duration !== undefined) && /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 items-center gap-2 px-1",
        children: [
          title ? /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1 truncate text-base font-medium",
            children: title
          }) : null,
          duration !== undefined ? /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: formatMediaDuration(duration)
          }) : null
        ]
      })
    ]
  });
}

export { VideoPlayer2 };
