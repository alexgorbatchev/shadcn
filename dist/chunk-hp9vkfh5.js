import {
  AnalyticsLink
} from "./chunk-m4geb1s5.js";
import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/LinkPreview.tsx
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function LinkPreview2({
  href,
  title,
  description,
  image,
  imageAlt,
  siteName,
  favicon,
  layout = "card",
  ...props
}) {
  const [failedImage, setFailedImage] = useState();
  const [failedFavicon, setFailedFavicon] = useState();
  const safeUrl = safeHref(href);
  const host = hostOf(href);
  const site = siteName ?? host;
  const label = title || host || safeUrl || "Untitled link";
  const hasImage = image !== undefined && image !== "" && failedImage !== image;
  const hasFavicon = favicon !== undefined && favicon !== "" && failedFavicon !== favicon;
  const imageFrame = hasImage ? /* @__PURE__ */ jsx("div", {
    "data-testid": "LinkPreview--image",
    "data-slot": "link-preview-image",
    className: cn2(field, "relative shrink-0 overflow-hidden", layout === "card" ? "aspect-video w-full" : "size-16"),
    children: /* @__PURE__ */ jsx("img", {
      src: image,
      alt: imageAlt ?? "",
      className: "size-full object-cover",
      onError: () => setFailedImage(image)
    })
  }) : null;
  return /* @__PURE__ */ jsxs("article", {
    "data-testid": "LinkPreview",
    "data-slot": "link-preview",
    "data-layout": layout,
    className: cn2(paper, "focus-within:ring-foreground/20 relative flex w-full max-w-sm overflow-hidden rounded-md transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none focus-within:ring-1 hover:-translate-y-px motion-reduce:transition-none", layout === "card" ? "flex-col" : "items-stretch"),
    ...props,
    children: [
      imageFrame,
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col gap-1 p-3",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 items-center gap-1.5",
            children: [
              hasFavicon ? /* @__PURE__ */ jsx("img", {
                "data-slot": "link-preview-favicon",
                src: favicon,
                alt: "",
                className: "size-4 shrink-0 rounded-sm object-cover",
                onError: () => setFailedFavicon(favicon)
              }) : /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                "data-slot": "link-preview-site-initial",
                className: cn2(field, "text-muted-foreground flex size-4 shrink-0 items-center justify-center rounded-sm text-[9px] font-medium"),
                children: site?.charAt(0).toUpperCase() ?? "?"
              }),
              site ? /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground truncate"),
                children: site
              }) : null
            ]
          }),
          safeUrl ? /* @__PURE__ */ jsxs(AnalyticsLink, {
            component: "LinkPreview",
            href: safeUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-foreground/90 line-clamp-2 text-base leading-5 font-medium after:absolute after:inset-0 after:z-10",
            children: [
              label,
              /* @__PURE__ */ jsx("span", {
                className: "sr-only",
                children: "(opens in a new tab)"
              })
            ]
          }) : /* @__PURE__ */ jsx("span", {
            className: "text-foreground/90 line-clamp-2 text-base leading-5 font-medium",
            children: label
          }),
          description ? /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground line-clamp-2 text-sm leading-relaxed",
            children: description
          }) : null
        ]
      })
    ]
  });
}

export { LinkPreview2 };
