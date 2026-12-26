import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  Resizable2,
  ResizablePanel2,
  ResizableHandle2
} from "./chunk-em8mq6nd.js";
import {
  Sheet2,
  SheetTrigger2,
  SheetClose2,
  SheetContent2,
  SheetTitle2
} from "./chunk-zgdh283q.js";
import {
  useMediaQuery2
} from "./chunk-6a7mjjx1.js";
import {
  Thread2
} from "./chunk-yxs0prqt.js";

// src/components/assistant-ui/native/AssistantSidebar.tsx
import { ArrowLeftIcon, MessageSquareIcon } from "lucide-react";

// src/components/assistant-ui/hooks/useIsMobile.ts
function useIsMobile() {
  return useMediaQuery2("(max-width: 767px)");
}

// src/components/assistant-ui/native/AssistantSidebar.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function AssistantSidebar2({ children }) {
  const isMobile = useIsMobile();
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "assistant-sidebar",
    className: "flex size-full min-h-0 flex-col",
    children: [
      /* @__PURE__ */ jsxs(Resizable2, {
        orientation: "horizontal",
        className: "min-h-0 flex-1",
        children: [
          /* @__PURE__ */ jsx(ResizablePanel2, {
            children
          }),
          !isMobile && /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx(ResizableHandle2, {
                withHandle: true,
                thickness: "strong"
              }),
              /* @__PURE__ */ jsx(ResizablePanel2, {
                children: /* @__PURE__ */ jsx(Thread2, {})
              })
            ]
          })
        ]
      }),
      isMobile && /* @__PURE__ */ jsx("div", {
        className: "border-t border-border p-panel-sm",
        children: /* @__PURE__ */ jsxs(Sheet2, {
          children: [
            /* @__PURE__ */ jsxs(SheetTrigger2, {
              render: /* @__PURE__ */ jsx(Button2, {
                variant: "outline",
                fullWidth: true
              }),
              children: [
                /* @__PURE__ */ jsx(MessageSquareIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                "Open chat"
              ]
            }),
            /* @__PURE__ */ jsx(SheetContent2, {
              width: "100%",
              showCloseButton: false,
              children: /* @__PURE__ */ jsxs("div", {
                className: "flex min-h-0 flex-1 flex-col",
                children: [
                  /* @__PURE__ */ jsxs("div", {
                    className: "flex items-center gap-2 border-b border-border p-panel-sm",
                    children: [
                      /* @__PURE__ */ jsxs(SheetClose2, {
                        render: /* @__PURE__ */ jsx(Button2, {
                          variant: "outline"
                        }),
                        children: [
                          /* @__PURE__ */ jsx(ArrowLeftIcon, {
                            "aria-hidden": "true",
                            "data-icon": "inline-start",
                            className: "rtl:rotate-180"
                          }),
                          "Back to page"
                        ]
                      }),
                      /* @__PURE__ */ jsx(SheetTitle2, {
                        children: "Chat"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx("div", {
                    className: "min-h-0 flex-1",
                    children: /* @__PURE__ */ jsx(Thread2, {})
                  })
                ]
              })
            })
          ]
        })
      })
    ]
  });
}

export { AssistantSidebar2 };
