import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  buttonVariants2
} from "./chunk-n55bgxnb.js";
import {
  AudioPlayer2
} from "./chunk-2qb0k319.js";
import {
  VideoPlayer2
} from "./chunk-s2wnghce.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";

// src/components/assistant-ui/utils/fileUtils.ts
import { FileIcon, FileTextIcon, ImageIcon, MusicIcon, VideoIcon, BracesIcon } from "lucide-react";
function getMimeTypeIcon(mimeType) {
  const type = mimeType.toLowerCase();
  if (type.startsWith("image/")) {
    return ImageIcon;
  }
  if (type === "application/pdf") {
    return FileTextIcon;
  }
  if (type === "application/json") {
    return BracesIcon;
  }
  if (type.startsWith("text/")) {
    return FileTextIcon;
  }
  if (type.startsWith("audio/")) {
    return MusicIcon;
  }
  if (type.startsWith("video/")) {
    return VideoIcon;
  }
  return FileIcon;
}
function getFileDataKind(data, sourceType) {
  if (sourceType === "url" && /^data:/i.test(data))
    return "data-uri";
  if (sourceType)
    return sourceType;
  if (/^data:/i.test(data))
    return "data-uri";
  if (/^(https?:\/\/|blob:)/i.test(data))
    return "url";
  return "base64";
}
function isUnsafeScheme(data) {
  return /^[a-z][a-z\d+.-]*:/i.test(data) && !/^(data:|https?:\/\/|blob:)/i.test(data);
}
function getFileHref(data, mimeType, sourceType) {
  if (isUnsafeScheme(data))
    return null;
  const kind = getFileDataKind(data, sourceType);
  if (kind === "id")
    return null;
  if (kind === "data-uri")
    return /^data:[^,]*,/i.test(data) ? data : null;
  if (kind === "url")
    return /^(https?:\/\/|blob:)/i.test(data) ? data : null;
  return `data:${mimeType};base64,${data}`;
}
function getBase64PayloadSize(payload) {
  const padding = payload.endsWith("==") ? 2 : payload.endsWith("=") ? 1 : 0;
  const firstNonBase64 = payload.search(/[^A-Za-z\d+/]/);
  if (firstNonBase64 !== -1 && firstNonBase64 !== payload.length - padding || payload.length % 4 === 1 || padding > 0 && payload.length % 4 !== 0) {
    return 0;
  }
  return Math.floor(payload.length * 3 / 4) - padding;
}
function getBase64Size(base64) {
  const payload = /[\t\n\f\r ]/.test(base64) ? base64.replace(/[\t\n\f\r ]/g, "") : base64;
  return getBase64PayloadSize(payload);
}
function getDataUrlSize(data) {
  const fragment = data.indexOf("#");
  const end = fragment < 0 ? data.length : fragment;
  const comma = data.indexOf(",");
  if (comma < 0 || comma >= end) {
    return 0;
  }
  let payload = data.slice(comma + 1, end);
  if (/;base64$/i.test(data.slice(0, comma))) {
    if (/[%\t\n\f\r ]/.test(payload)) {
      payload = payload.replace(/%([\da-f]{2})/gi, (_match, hex) => String.fromCharCode(Number.parseInt(hex, 16))).replace(/[\t\n\f\r ]/g, "");
    }
    return getBase64PayloadSize(payload);
  }
  return new TextEncoder().encode(payload.replace(/%[\da-f]{2}/gi, "_")).byteLength;
}
function getFileLabel(mimeType) {
  const subtype = /^[^/;]+\/(?:x-)?(?:[^;+]*\.)?([^;+.\s]+)/.exec(mimeType.toLowerCase())?.[1];
  if (!subtype || subtype === "octet-stream")
    return "File";
  if (subtype === "plain")
    return "Text file";
  return `${subtype.toUpperCase()} file`;
}
function formatFileSize(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// src/components/assistant-ui/elements/File.tsx
import { cva } from "class-variance-authority";
import { FileIcon as FileIcon2, DownloadIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var fileVariants = cva("inline-flex max-w-full items-center gap-2 rounded-md text-foreground transition-colors", {
  variants: {
    variant: {
      outline: "border border-frame-edge bg-card text-card-foreground shadow-frame",
      ghost: "bg-transparent",
      muted: "bg-secondary"
    },
    size: {
      sm: "px-1.5 py-1 text-sm",
      default: "px-2 py-1.5 text-sm",
      lg: "p-2 text-base"
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "default"
  }
});
function FileRoot2({ variant, size, children, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "FileRoot",
    "data-slot": "file-root",
    "data-variant": variant,
    "data-size": size,
    className: cn2(fileVariants({ variant, size })),
    ...props,
    children
  });
}
function FileIconDisplay2({ mimeType, children, ...props }) {
  const IconComponent = mimeType ? getMimeTypeIcon(mimeType) : FileIcon2;
  return /* @__PURE__ */ jsx(IconSlot2, {
    "data-testid": "FileIconDisplay",
    "data-slot": "file-icon",
    ...props,
    children: children ?? /* @__PURE__ */ jsx(IconComponent, {
      "aria-hidden": "true",
      className: cn2("size-4", "text-muted-foreground")
    })
  });
}
function FileName2({ children, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "FileName",
    "data-slot": "file-name",
    className: cn2("min-w-0 flex-1 truncate font-medium"),
    ...props,
    children: children || "Unnamed file"
  });
}
function FileSize2({ bytes, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "FileSize",
    "data-slot": "file-size",
    className: cn2("text-muted-foreground shrink-0"),
    ...props,
    children: formatFileSize(bytes)
  });
}
function FileDownload2({
  data,
  mimeType,
  filename,
  sourceType,
  children,
  ...props
}) {
  if (typeof data !== "string")
    return null;
  const kind = getFileDataKind(data, sourceType);
  const href = getFileHref(data, mimeType, sourceType);
  if (!href)
    return null;
  return /* @__PURE__ */ jsxs(AnalyticsLink, {
    component: "FileDownload",
    "data-testid": "FileDownload",
    "data-slot": "file-download",
    href,
    download: filename || "download",
    ...kind === "url" && { target: "_blank", rel: "noopener noreferrer" },
    className: cn2(buttonVariants2({
      variant: "secondary",
      size: children ? "default" : "icon",
      hitArea: children ? "control" : "large"
    })),
    "aria-label": !children ? `Download ${filename || "file"}` : undefined,
    ...props,
    children: [
      !children ? /* @__PURE__ */ jsx(DownloadIcon, {
        "aria-hidden": "true"
      }) : null,
      children
    ]
  });
}
function FilePlayer2({ data, mimeType, filename, sourceType, ...props }) {
  const src = getFileHref(data, mimeType, sourceType);
  const normalizedMimeType = mimeType.toLowerCase();
  if (!src || !normalizedMimeType.startsWith("audio/") && !normalizedMimeType.startsWith("video/")) {
    return null;
  }
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "FilePlayer",
    "data-slot": "file-player",
    ...props,
    children: normalizedMimeType.startsWith("audio/") ? /* @__PURE__ */ jsx(AudioPlayer2, {
      src,
      title: filename
    }) : /* @__PURE__ */ jsx(VideoPlayer2, {
      src,
      title: filename
    })
  });
}
function File2({ filename, data, mimeType, sourceType }) {
  const kind = getFileDataKind(data, sourceType);
  const showSize = typeof data === "string" && (kind === "base64" || kind === "data-uri");
  const mediaSource = getFileHref(data, mimeType, sourceType);
  const isAudio = mimeType.toLowerCase().startsWith("audio/");
  const isMedia = isAudio || mimeType.toLowerCase().startsWith("video/");
  if (mediaSource && isMedia) {
    return /* @__PURE__ */ jsxs("div", {
      "data-testid": "File",
      className: cn2("flex w-full flex-col gap-2", isAudio ? "max-w-md" : "max-w-xl"),
      children: [
        /* @__PURE__ */ jsx(FilePlayer2, {
          data,
          mimeType,
          ...filename !== undefined && { filename },
          ...sourceType !== undefined && { sourceType }
        }),
        /* @__PURE__ */ jsxs("div", {
          className: "flex min-w-0 items-center justify-end gap-2",
          children: [
            showSize && /* @__PURE__ */ jsx(FileSize2, {
              bytes: kind === "data-uri" ? getDataUrlSize(data) : getBase64Size(data)
            }),
            /* @__PURE__ */ jsx(FileDownload2, {
              data,
              mimeType,
              ...filename !== undefined && { filename },
              ...sourceType !== undefined && { sourceType }
            })
          ]
        })
      ]
    });
  }
  return /* @__PURE__ */ jsxs(FileRoot2, {
    "data-testid": "File",
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(FileIconDisplay2, {
            mimeType
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col gap-0.5",
            children: [
              /* @__PURE__ */ jsx(FileName2, {
                children: filename || getFileLabel(mimeType)
              }),
              showSize && /* @__PURE__ */ jsx(FileSize2, {
                bytes: kind === "data-uri" ? getDataUrlSize(data) : getBase64Size(data)
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(FileDownload2, {
        data,
        mimeType,
        ...filename !== undefined && { filename },
        ...sourceType !== undefined && { sourceType }
      })
    ]
  });
}

export { getFileHref, FileRoot2, FileIconDisplay2, FileName2, FileSize2, FileDownload2, FilePlayer2, File2 };
