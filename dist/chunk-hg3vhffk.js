import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  DecorativeSpinner
} from "./chunk-4wzynvdj.js";
import {
  TooltipProvider2,
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2
} from "./chunk-j96rq7kq.js";
import {
  Dialog2,
  DialogTrigger2,
  DialogContent2,
  DialogTitle2
} from "./chunk-0d4p7et5.js";
import {
  Avatar2,
  AvatarImage2,
  AvatarFallback2
} from "./chunk-wvpy2zgs.js";
import {
  TooltipIconButton2
} from "./chunk-vmg5fks5.js";

// src/components/assistant-ui/native/AttachmentPreview.tsx
import { useState, isValidElement } from "react";
import { XIcon, PlusIcon, FileText, AlertCircleIcon } from "lucide-react";
import { AttachmentPrimitive, ComposerPrimitive, MessagePrimitive, useAuiState as useAuiState2, useAui } from "@assistant-ui/react";

// src/components/assistant-ui/hooks/useAttachmentSrc.ts
import { useMemo, useSyncExternalStore } from "react";
import { useAuiState } from "@assistant-ui/react";
import { useShallow } from "zustand/react/shallow";
function createFileSourceStore(file) {
  let url;
  return {
    subscribe(onChange) {
      if (file === undefined)
        return () => {};
      const objectUrl = URL.createObjectURL(file);
      url = objectUrl;
      onChange();
      return () => {
        URL.revokeObjectURL(objectUrl);
        url = undefined;
      };
    },
    getSnapshot: () => url
  };
}
function readServerSnapshot() {
  return;
}
function useAttachmentSrc() {
  const { file, src } = useAuiState(useShallow((state) => {
    if (state.attachment.type !== "image")
      return {};
    if (state.attachment.file)
      return { file: state.attachment.file };
    const image = state.attachment.content?.find((part) => part.type === "image")?.image;
    return image ? { src: image } : {};
  }));
  const store = useMemo(() => createFileSourceStore(file), [file]);
  return useSyncExternalStore(store.subscribe, store.getSnapshot, readServerSnapshot) ?? src;
}

// src/components/assistant-ui/native/AttachmentPreview.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var AttachmentPreview = ({ src, name }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  return /* @__PURE__ */ jsx("img", {
    src,
    alt: `Preview of ${name}`,
    className: cn2("block h-auto max-h-[80vh] w-auto max-w-full rounded-sm object-contain transition-opacity duration-300 motion-reduce:transition-none", isLoaded ? "aui-attachment-preview-image-loaded opacity-100" : "aui-attachment-preview-image-loading opacity-0"),
    onLoad: () => setIsLoaded(true)
  });
};
var AttachmentPreviewDialog = ({ children, src, name }) => {
  if (!src)
    return children;
  return /* @__PURE__ */ jsxs(Dialog2, {
    children: [
      /* @__PURE__ */ jsx(DialogTrigger2, {
        render: isValidElement(children) ? children : /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "AttachmentPreviewDialog",
          type: "button"
        }),
        children: isValidElement(children) ? undefined : children
      }),
      /* @__PURE__ */ jsxs(DialogContent2, {
        size: "wide",
        children: [
          /* @__PURE__ */ jsxs(DialogTitle2, {
            className: "sr-only",
            children: [
              "Preview ",
              name
            ]
          }),
          /* @__PURE__ */ jsx("div", {
            className: "aui-attachment-preview bg-background relative mx-auto flex max-h-[80dvh] w-full items-center justify-center overflow-hidden rounded-sm",
            children: /* @__PURE__ */ jsx(AttachmentPreview, {
              src,
              name
            })
          })
        ]
      })
    ]
  });
};
var AttachmentThumb = ({ src }) => {
  return /* @__PURE__ */ jsxs(Avatar2, {
    size: "lg",
    children: [
      /* @__PURE__ */ jsx(AvatarImage2, {
        src,
        alt: ""
      }),
      /* @__PURE__ */ jsx(AvatarFallback2, {
        children: /* @__PURE__ */ jsx(FileText, {
          "aria-hidden": "true",
          className: "size-4 shrink-0 text-muted-foreground"
        })
      })
    ]
  });
};
var AttachmentUI = () => {
  const aui = useAui();
  const isComposer = aui.attachment.source !== "message";
  const src = useAttachmentSrc();
  const name = useAuiState2((s) => s.attachment.name);
  const typeLabel = useAuiState2((s) => {
    const type = s.attachment.type;
    switch (type) {
      case "image":
        return "Image";
      case "document":
        return "Document";
      case "file":
        return "File";
      default:
        return type;
    }
  });
  const uploadState = useAuiState2((s) => s.attachment.status.type === "incomplete" && s.attachment.status.reason === "error" ? "error" : s.attachment.status.type === "running" || s.optional.message?.submission !== undefined && s.attachment.status.type !== "complete" ? "uploading" : undefined);
  const isUploading = uploadState === "uploading";
  const isError = uploadState === "error";
  const errorMessage = useAuiState2((s) => s.attachment.status.type === "incomplete" && s.attachment.status.reason === "error" ? s.attachment.status.message ?? "Upload failed" : undefined);
  return /* @__PURE__ */ jsx(TooltipProvider2, {
    children: /* @__PURE__ */ jsxs(Tooltip2, {
      children: [
        /* @__PURE__ */ jsxs(AttachmentPrimitive.Root, {
          render: /* @__PURE__ */ jsx("div", {
            className: "aui-attachment-root relative"
          }),
          children: [
            /* @__PURE__ */ jsx(AttachmentPreviewDialog, {
              src,
              name,
              children: /* @__PURE__ */ jsxs(TooltipTrigger2, {
                render: /* @__PURE__ */ jsx(AnalyticsButton, {
                  component: "AttachmentUI",
                  type: "button",
                  "aria-label": src ? `Preview ${name}` : `${typeLabel} attachment ${name}`,
                  className: "relative flex size-14 items-center justify-center overflow-hidden rounded-sm border border-border bg-secondary hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                }),
                children: [
                  /* @__PURE__ */ jsx(AttachmentThumb, {
                    src
                  }),
                  isUploading && /* @__PURE__ */ jsx("span", {
                    "aria-hidden": "true",
                    className: "absolute inset-0 flex items-center justify-center bg-background/80",
                    children: /* @__PURE__ */ jsx(DecorativeSpinner, {
                      className: "text-muted-foreground"
                    })
                  }),
                  isError && /* @__PURE__ */ jsx("span", {
                    "aria-hidden": "true",
                    className: "absolute inset-0 flex items-center justify-center bg-background/80",
                    children: /* @__PURE__ */ jsx(AlertCircleIcon, {
                      className: "size-4 text-destructive"
                    })
                  })
                ]
              })
            }),
            isComposer && /* @__PURE__ */ jsx(AttachmentRemove, {
              name
            }),
            isError && /* @__PURE__ */ jsx("p", {
              role: "alert",
              className: "max-w-56 py-1 text-sm text-destructive",
              children: errorMessage
            })
          ]
        }),
        /* @__PURE__ */ jsx(TooltipContent2, {
          side: "top",
          children: /* @__PURE__ */ jsx(AttachmentPrimitive.Name, {})
        })
      ]
    })
  });
};
var AttachmentRemove = ({ name }) => {
  return /* @__PURE__ */ jsx(AttachmentPrimitive.Remove, {
    asChild: true,
    children: /* @__PURE__ */ jsx(TooltipIconButton2, {
      tooltip: `Remove ${name}`,
      side: "top",
      children: /* @__PURE__ */ jsx(XIcon, {
        "aria-hidden": "true",
        className: "size-3.5 shrink-0"
      })
    })
  });
};
function UserMessageAttachments2() {
  return /* @__PURE__ */ jsx("div", {
    className: "aui-user-message-attachments-end col-span-full col-start-1 row-start-1 flex w-full flex-row justify-end gap-2 empty:hidden",
    children: /* @__PURE__ */ jsx(MessagePrimitive.Attachments, {
      children: () => /* @__PURE__ */ jsx(AttachmentUI, {})
    })
  });
}
function ComposerAttachments3() {
  return /* @__PURE__ */ jsx("div", {
    className: "aui-composer-attachments flex w-full flex-row items-center gap-2 overflow-x-auto empty:hidden",
    children: /* @__PURE__ */ jsx(ComposerPrimitive.Attachments, {
      children: () => /* @__PURE__ */ jsx(AttachmentUI, {})
    })
  });
}
function ComposerAddAttachment2() {
  return /* @__PURE__ */ jsx(ComposerPrimitive.AddAttachment, {
    asChild: true,
    children: /* @__PURE__ */ jsx(TooltipIconButton2, {
      tooltip: "Add Attachment",
      side: "bottom",
      variant: "ghost",
      "aria-label": "Add Attachment",
      children: /* @__PURE__ */ jsx(PlusIcon, {
        "aria-hidden": "true",
        className: "size-4 shrink-0"
      })
    })
  });
}

export { UserMessageAttachments2, ComposerAttachments3, ComposerAddAttachment2 };
