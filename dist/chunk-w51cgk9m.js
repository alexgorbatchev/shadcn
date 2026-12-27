import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  GitHubIcon2
} from "./chunk-4bjqbky7.js";
import {
  Sidebar2,
  SidebarRail2,
  SidebarHeader2,
  SidebarFooter2,
  SidebarContent2,
  SidebarMenu2,
  SidebarMenuItem2,
  SidebarMenuButton2
} from "./chunk-5w7wpfkt.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  ThreadList3
} from "./chunk-629tb0r2.js";

// src/components/assistant-ui/native/ThreadListSidebar.tsx
import { MessagesSquare } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ThreadListSidebar2({ ...props }) {
  return /* @__PURE__ */ jsxs(Sidebar2, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(SidebarHeader2, {
        className: "border-y border-sidebar-border",
        children: /* @__PURE__ */ jsx(SidebarMenu2, {
          children: /* @__PURE__ */ jsx(SidebarMenuItem2, {
            children: /* @__PURE__ */ jsxs(SidebarMenuButton2, {
              size: "lg",
              render: /* @__PURE__ */ jsx(AnalyticsLink, {
                component: "ThreadListSidebar",
                href: "https://assistant-ui.com",
                target: "_blank",
                rel: "noopener noreferrer"
              }),
              children: [
                /* @__PURE__ */ jsx(MessagesSquare, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                }),
                /* @__PURE__ */ jsx("div", {
                  className: "aui-sidebar-header-heading me-6 flex flex-col gap-0.5 leading-none",
                  children: /* @__PURE__ */ jsx("span", {
                    className: "aui-sidebar-header-title font-semibold",
                    children: "assistant-ui"
                  })
                })
              ]
            })
          })
        })
      }),
      /* @__PURE__ */ jsx(SidebarContent2, {
        className: "p-panel",
        children: /* @__PURE__ */ jsx(ThreadList3, {})
      }),
      props.collapsible !== "none" && /* @__PURE__ */ jsx(SidebarRail2, {}),
      /* @__PURE__ */ jsx(SidebarFooter2, {
        className: "border-y border-sidebar-border",
        children: /* @__PURE__ */ jsx(SidebarMenu2, {
          children: /* @__PURE__ */ jsx(SidebarMenuItem2, {
            children: /* @__PURE__ */ jsx(SidebarMenuButton2, {
              size: "lg",
              render: /* @__PURE__ */ jsx(AnalyticsLink, {
                component: "ThreadListSidebar",
                href: "https://github.com/assistant-ui/assistant-ui",
                target: "_blank",
                rel: "noopener noreferrer"
              }),
              children: /* @__PURE__ */ jsxs("div", {
                className: "flex items-start gap-control-gap",
                children: [
                  /* @__PURE__ */ jsx(IconSlot2, {
                    className: "leading-none",
                    children: /* @__PURE__ */ jsx(GitHubIcon2, {})
                  }),
                  /* @__PURE__ */ jsxs("span", {
                    className: "aui-sidebar-footer-heading flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:sr-only",
                    children: [
                      /* @__PURE__ */ jsx("span", {
                        className: "aui-sidebar-footer-title font-semibold",
                        children: "GitHub"
                      }),
                      /* @__PURE__ */ jsx("span", {
                        children: "View Source"
                      })
                    ]
                  })
                ]
              })
            })
          })
        })
      })
    ]
  });
}

export { ThreadListSidebar2 };
