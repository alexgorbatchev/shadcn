import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  Dialog2,
  DialogContent2,
  DialogTitle2
} from "./chunk-b537a5gj.js";
import {
  ImageViewer2
} from "./chunk-xd4a5278.js";
import {
  safeHref
} from "./chunk-xhtsnwnb.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";
import {
  field,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ImageGallery.tsx
import { ChevronLeftIcon, ChevronRightIcon, ExternalLinkIcon, ImageOffIcon } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var keyForImage = (image) => `${image.id}\x00${image.src}`;
function ImageGallery2({ images, maxVisible = 6, onOpen, ...props }) {
  const [activeId, setActiveId] = useState(null);
  const [failedImages, setFailedImages] = useState(() => new Set);
  const triggerRef = useRef(null);
  const previousRef = useRef(null);
  const nextRef = useRef(null);
  const index = images.findIndex((image) => image.id === activeId);
  if (activeId !== null && index === -1)
    setActiveId(null);
  const activeImage = index === -1 ? undefined : images[index];
  const sourceHref = safeHref(activeImage?.source?.url);
  const visibleCount = Math.floor(clamp(maxVisible, 1, images.length));
  const visibleImages = images.slice(0, visibleCount);
  const close = useCallback(() => {
    setActiveId(null);
  }, []);
  const focusDialog = useCallback((node) => {
    node?.closest('[role="dialog"]')?.focus();
  }, []);
  const show = useCallback((nextIndex) => {
    const image = images[nextIndex];
    if (!image)
      return;
    if (nextIndex === 0 && previousRef.current?.matches(":focus")) {
      nextRef.current?.focus();
    } else if (nextIndex === images.length - 1 && nextRef.current?.matches(":focus")) {
      previousRef.current?.focus();
    }
    setActiveId(image.id);
  }, [images]);
  const open = (nextIndex, trigger) => {
    const image = images[nextIndex];
    if (!image)
      return;
    triggerRef.current = trigger;
    setActiveId(image.id);
    onOpen?.(image.id);
  };
  const markFailed = (image) => {
    const key = keyForImage(image);
    setFailedImages((current) => current.has(key) ? current : new Set(current).add(key));
  };
  if (images.length === 0)
    return null;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ImageGallery",
    "data-slot": "image-gallery",
    className: cn2("@container w-full max-w-md"),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        className: "grid grid-cols-2 gap-2 @sm:grid-cols-3",
        children: visibleImages.map((image, imageIndex) => {
          const failed = failedImages.has(keyForImage(image));
          const overflow = imageIndex === visibleCount - 1 && images.length > visibleCount;
          return /* @__PURE__ */ jsxs(AnalyticsButton, {
            component: "ImageGallery",
            type: "button",
            "aria-label": `Open image: ${image.alt}`,
            onClick: (event) => open(imageIndex, event.currentTarget),
            className: cn2(field, "focus-visible:ring-focus relative aspect-square overflow-hidden rounded-md transition-colors duration-150 outline-none focus-visible:ring-(length:--focus-line) motion-reduce:transition-none"),
            children: [
              failed ? /* @__PURE__ */ jsxs("span", {
                className: "text-muted-foreground flex size-full items-center justify-center",
                children: [
                  /* @__PURE__ */ jsx(ImageOffIcon, {
                    "aria-hidden": "true",
                    className: cn2("size-4")
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "sr-only",
                    children: "Image unavailable"
                  })
                ]
              }) : /* @__PURE__ */ jsx("img", {
                src: image.src,
                alt: image.alt,
                loading: "lazy",
                className: "size-full object-cover",
                onError: () => markFailed(image)
              }),
              overflow ? /* @__PURE__ */ jsxs("span", {
                "data-theme": "dark",
                className: "absolute inset-0 flex items-center justify-center bg-background/75 text-base font-medium text-foreground",
                children: [
                  "+",
                  images.length - visibleCount
                ]
              }) : null
            ]
          }, image.id);
        })
      }),
      activeImage ? /* @__PURE__ */ jsx(Dialog2, {
        open: true,
        onOpenChange: (nextOpen) => {
          if (!nextOpen)
            close();
        },
        children: /* @__PURE__ */ jsxs(DialogContent2, {
          size: "wide",
          className: "[&_[data-slot=image-viewer-toolbar]]:pe-10",
          "aria-describedby": undefined,
          finalFocus: triggerRef,
          onKeyDown: (event) => {
            if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
              return;
            if (event.key === "ArrowLeft" && index > 0) {
              event.preventDefault();
              show(index - 1);
            } else if (event.key === "ArrowRight" && index < images.length - 1) {
              event.preventDefault();
              show(index + 1);
            }
          },
          children: [
            /* @__PURE__ */ jsxs(DialogTitle2, {
              className: "sr-only",
              children: [
                "Image ",
                index + 1,
                " of ",
                images.length
              ]
            }),
            /* @__PURE__ */ jsx("div", {
              ref: focusDialog,
              className: "flex h-[min(63dvh,24rem)] min-h-0 items-center justify-center",
              children: failedImages.has(keyForImage(activeImage)) ? /* @__PURE__ */ jsxs("div", {
                className: "text-muted-foreground flex size-full items-center justify-center",
                children: [
                  /* @__PURE__ */ jsx(ImageOffIcon, {
                    "aria-hidden": "true",
                    className: cn2("size-4")
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "sr-only",
                    children: "Image unavailable"
                  })
                ]
              }) : /* @__PURE__ */ jsx(ImageViewer2, {
                src: activeImage.src,
                alt: activeImage.alt,
                defaultZoom: "fit",
                showZoomControl: true,
                onError: () => markFailed(activeImage)
              })
            }),
            /* @__PURE__ */ jsxs("div", {
              className: "flex min-w-0 items-center gap-2",
              children: [
                /* @__PURE__ */ jsx(Button2, {
                  ref: previousRef,
                  type: "button",
                  "aria-label": "Previous image",
                  disabled: index === 0,
                  onClick: () => show(index - 1),
                  variant: "ghost",
                  size: "icon",
                  children: /* @__PURE__ */ jsx(ChevronLeftIcon, {
                    "aria-hidden": "true"
                  })
                }),
                /* @__PURE__ */ jsxs("div", {
                  className: "flex min-w-0 flex-1 items-center gap-2 text-sm",
                  children: [
                    activeImage.caption ? /* @__PURE__ */ jsx("p", {
                      className: "text-foreground/75 truncate",
                      children: activeImage.caption
                    }) : null,
                    activeImage.source?.label ? sourceHref ? /* @__PURE__ */ jsxs(AnalyticsLink, {
                      component: "ImageGallery",
                      href: sourceHref,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-muted-foreground hover:text-foreground/80 flex min-w-0 items-center gap-1 truncate transition-colors",
                      children: [
                        /* @__PURE__ */ jsx("span", {
                          className: "truncate",
                          children: activeImage.source.label
                        }),
                        /* @__PURE__ */ jsx(ExternalLinkIcon, {
                          "aria-hidden": "true",
                          className: cn2("size-3.5")
                        }),
                        /* @__PURE__ */ jsx("span", {
                          className: "sr-only",
                          children: "(opens in a new tab)"
                        })
                      ]
                    }) : /* @__PURE__ */ jsx("span", {
                      className: "text-muted-foreground truncate",
                      children: activeImage.source.label
                    }) : null
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: cn2(mono, "text-muted-foreground shrink-0"),
                  children: [
                    index + 1,
                    " / ",
                    images.length
                  ]
                }),
                /* @__PURE__ */ jsx(Button2, {
                  ref: nextRef,
                  type: "button",
                  "aria-label": "Next image",
                  disabled: index === images.length - 1,
                  onClick: () => show(index + 1),
                  variant: "ghost",
                  size: "icon",
                  children: /* @__PURE__ */ jsx(ChevronRightIcon, {
                    "aria-hidden": "true"
                  })
                })
              ]
            })
          ]
        })
      }) : null
    ]
  });
}

export { ImageGallery2 };
