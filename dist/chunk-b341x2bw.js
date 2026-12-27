import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";
import {
  paper,
  field,
  mono
} from "./chunk-fw9zexth.js";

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
    className: cn2("relative shrink-0 overflow-hidden border-border bg-secondary", layout === "card" ? "aspect-video w-full border-b" : "min-h-16 w-20 self-stretch border-e"),
    children: /* @__PURE__ */ jsx("img", {
      src: image,
      alt: imageAlt ?? "",
      className: "absolute inset-0 size-full object-cover",
      onError: () => setFailedImage(image)
    })
  }) : null;
  return /* @__PURE__ */ jsxs("article", {
    "data-testid": "LinkPreview",
    "data-slot": "link-preview",
    "data-layout": layout,
    className: cn2(paper, "relative flex w-full max-w-sm overflow-hidden rounded-md transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] has-focus-visible:border-focus has-focus-visible:ring-(length:--focus-extra) has-focus-visible:ring-focus hover:-translate-y-px motion-reduce:transition-none", layout === "card" ? "flex-col" : "items-stretch"),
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
            className: "line-clamp-2 text-base leading-5 font-medium text-foreground outline-none after:absolute after:inset-0 after:z-10",
            children: [
              label,
              /* @__PURE__ */ jsx("span", {
                className: "sr-only",
                children: "(opens in a new tab)"
              })
            ]
          }) : /* @__PURE__ */ jsx("span", {
            className: "text-foreground line-clamp-2 text-base leading-5 font-medium",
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
