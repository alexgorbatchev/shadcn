import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  buttonVariants2,
  Button2
} from "./chunk-6w7x45f2.js";
import {
  AnalyticsNamedButton
} from "./chunk-5skrdbqk.js";
import {
  DecorativeSpinner
} from "./chunk-ae7p6eka.js";
import {
  AnalyticsLink
} from "./chunk-m4geb1s5.js";
import {
  OptionSelect2
} from "./chunk-twez9psk.js";
import {
  Badge2
} from "./chunk-zx239exx.js";
import {
  Dialog2,
  DialogTrigger2,
  DialogContent2,
  DialogHeader2,
  DialogTitle2,
  DialogDescription2
} from "./chunk-nt6jwbae.js";
import {
  Input2
} from "./chunk-g3ss3wf8.js";
import {
  Label2
} from "./chunk-n6edmbfq.js";
import {
  Separator2
} from "./chunk-ee38q7yp.js";
import {
  RowIcon
} from "./chunk-5p9ycrk1.js";

// src/components/assistant-ui/native/McpConfigDialog.tsx
import { useId, useLayoutEffect as useLayoutEffect2, useState as useState3, isValidElement } from "react";
import { useAuiState as useAuiState4 } from "@assistant-ui/store";
import {
  McpAddFormPrimitive,
  McpManagerPrimitive,
  McpServerPrimitive
} from "@assistant-ui/react-mcp";
import {
  KeyRoundIcon,
  PlugIcon,
  PlugZapIcon,
  PlusIcon,
  ServerIcon,
  ShieldAlertIcon,
  Trash2Icon,
  UnplugIcon,
  XIcon
} from "lucide-react";

// src/components/assistant-ui/utils/mcpConfigState.ts
var FOCUSABLE_SELECTOR = "button:not([disabled]), a[href]";
var firstFocusable = (element) => element?.matches(FOCUSABLE_SELECTOR) ? element : element?.querySelector(FOCUSABLE_SELECTOR);
var indexOfServer = (list, element) => [...list.children].findIndex((card) => card.contains(element));
var isFocusLost = () => {
  const active = document.activeElement;
  return !active || active === document.body || active.getAttribute("role") === "dialog";
};
var STATUS_LABEL = {
  connected: "Connected",
  connecting: "Connecting…",
  authRequired: "Auth required",
  authPending: "Authorizing…",
  error: "Error",
  disconnected: "Disconnected"
};

// src/components/assistant-ui/hooks/useCustomServersSection.ts
import { useLayoutEffect, useRef, useState } from "react";
import { useAuiState } from "@assistant-ui/store";
function useCustomServersSection() {
  const serverIds = useAuiState((s) => s.mcp.customServers.map((server) => server.id).join("\x1F"));
  const [showForm, setShowForm] = useState(false);
  const listRef = useRef(null);
  const focusedServerRef = useRef(null);
  const addTriggerRef = useRef(null);
  const restoreFocusRef = useRef(false);
  useLayoutEffect(() => {
    if (showForm || !restoreFocusRef.current)
      return;
    restoreFocusRef.current = false;
    addTriggerRef.current?.focus();
  }, [showForm]);
  useLayoutEffect(() => {
    const list = listRef.current;
    const focused = focusedServerRef.current;
    if (!list || !focused)
      return;
    if (focused.element.isConnected) {
      focused.index = indexOfServer(list, focused.element);
      return;
    }
    focusedServerRef.current = null;
    if (!isFocusLost())
      return;
    (firstFocusable(list.children[focused.index]) ?? firstFocusable(list.nextElementSibling))?.focus();
  }, [serverIds]);
  const onListFocus = (list, element) => {
    focusedServerRef.current = {
      element,
      index: indexOfServer(list, element)
    };
  };
  const openForm = () => setShowForm(true);
  const closeForm = () => {
    restoreFocusRef.current = true;
    setShowForm(false);
  };
  return { showForm, listRef, addTriggerRef, onListFocus, openForm, closeForm };
}

// src/components/assistant-ui/hooks/useServerActionFocus.ts
import { useEffect, useRef as useRef2 } from "react";
import { useAuiState as useAuiState2 } from "@assistant-ui/store";
function useServerActionFocus() {
  const state = useAuiState2((s) => s.mcpServer.connectionState);
  const actionRef = useRef2(null);
  const focusedRef = useRef2(null);
  useEffect(() => {
    const focused = focusedRef.current;
    if (!focused || focused.isConnected)
      return;
    focusedRef.current = null;
    if (isFocusLost())
      actionRef.current?.focus();
  }, [state]);
  const onActionFocus = (element) => {
    focusedRef.current = element;
  };
  return { actionRef, onActionFocus };
}

// src/components/assistant-ui/hooks/useServerAnnouncement.ts
import { useEffect as useEffect2, useState as useState2 } from "react";
import { useAuiState as useAuiState3 } from "@assistant-ui/store";
function useServerAnnouncement() {
  const status = useAuiState3((s) => s.mcpServer.connectionState);
  const message = useAuiState3((s) => s.mcpServer.lastError?.message ?? null);
  const [seen, setSeen] = useState2({ status, message });
  const [announcement, setAnnouncement] = useState2("");
  if (seen.status !== status || seen.message !== message) {
    setSeen({ status, message });
    if (message && message !== seen.message) {
      setAnnouncement(`${STATUS_LABEL.error}: ${message}`);
    } else if (status !== seen.status) {
      setAnnouncement(STATUS_LABEL[status]);
    }
  }
  useEffect2(() => {
    if (!announcement)
      return;
    const timeout = setTimeout(() => setAnnouncement(""), 1000);
    return () => clearTimeout(timeout);
  }, [announcement]);
  return announcement;
}

// src/components/assistant-ui/native/McpConfigDialog.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function McpConfigDialog2({ children }) {
  return /* @__PURE__ */ jsxs(Dialog2, {
    children: [
      /* @__PURE__ */ jsx(DialogTrigger2, {
        render: isValidElement(children) ? children : /* @__PURE__ */ jsx(Button2, {
          variant: "ghost"
        }),
        children: isValidElement(children) ? undefined : children ?? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx(PlugIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "MCP servers"
          ]
        })
      }),
      /* @__PURE__ */ jsxs(DialogContent2, {
        children: [
          /* @__PURE__ */ jsxs(DialogHeader2, {
            children: [
              /* @__PURE__ */ jsx(DialogTitle2, {
                children: "MCP servers"
              }),
              /* @__PURE__ */ jsx(DialogDescription2, {
                children: "Connect to Model Context Protocol servers to expose their tools to this assistant."
              })
            ]
          }),
          /* @__PURE__ */ jsx(McpManagerPrimitive.Root, {
            children: /* @__PURE__ */ jsxs("div", {
              className: "flex flex-col gap-4",
              children: [
                /* @__PURE__ */ jsx(ConnectorsSection, {}),
                /* @__PURE__ */ jsx(CustomServersSection, {})
              ]
            })
          })
        ]
      })
    ]
  });
}
McpConfigDialog2.displayName = "McpConfigDialog";
var MCP_AUTH_OPTIONS = [
  { value: "oauth", label: "OAuth" },
  { value: "bearer", label: "Bearer token" },
  { value: "none", label: "None" }
];
function McpAuthSelect({ id, value, onChange }) {
  return /* @__PURE__ */ jsx(OptionSelect2, {
    id,
    width: "full",
    value,
    options: MCP_AUTH_OPTIONS,
    onValueChange: (next) => onChange?.({ target: { value: next } })
  });
}
function McpTextField({ onInvalidChange, ...props }) {
  const isInvalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
  useLayoutEffect2(() => {
    if (!isInvalid)
      return;
    onInvalidChange(true);
    return () => onInvalidChange(false);
  }, [isInvalid, onInvalidChange]);
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx(Input2, {
        ...props
      }),
      isInvalid && /* @__PURE__ */ jsx(McpAddFormPrimitive.Error, {
        className: "text-sm text-destructive"
      })
    ]
  });
}
var ConnectorsSection = () => {
  const hasConnectors = useAuiState4((s) => s.mcp.connectors.length > 0);
  if (!hasConnectors)
    return null;
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsxs("section", {
        className: "aui-mcp-connectors flex flex-col gap-2",
        children: [
          /* @__PURE__ */ jsx(SectionTitle, {
            children: "Connectors"
          }),
          /* @__PURE__ */ jsx("div", {
            className: "flex flex-col gap-2",
            children: /* @__PURE__ */ jsx(McpManagerPrimitive.Connectors, {
              children: () => /* @__PURE__ */ jsx(ServerCard, {})
            })
          })
        ]
      }),
      /* @__PURE__ */ jsx(Separator2, {})
    ]
  });
};
var CustomServersSection = () => {
  const { showForm, listRef, addTriggerRef, onListFocus, openForm, closeForm } = useCustomServersSection();
  return /* @__PURE__ */ jsxs("section", {
    className: "aui-mcp-custom-servers flex flex-col gap-2",
    children: [
      /* @__PURE__ */ jsx(SectionTitle, {
        children: "Custom servers"
      }),
      /* @__PURE__ */ jsx("div", {
        ref: listRef,
        className: "flex flex-col gap-2",
        onFocus: (e) => onListFocus(e.currentTarget, e.target),
        children: /* @__PURE__ */ jsx(McpManagerPrimitive.CustomServers, {
          children: () => /* @__PURE__ */ jsx(ServerCard, {})
        })
      }),
      !showForm && /* @__PURE__ */ jsx(McpManagerPrimitive.AddCustomTrigger, {
        ref: addTriggerRef,
        onClick: openForm,
        asChild: true,
        children: /* @__PURE__ */ jsxs(AnalyticsNamedButton, {
          component: "CustomServersSection",
          type: "button",
          className: "aui-mcp-add-trigger",
          children: [
            /* @__PURE__ */ jsx(PlusIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Add server"
          ]
        })
      }),
      showForm && /* @__PURE__ */ jsx(AddServerForm, {
        onClose: closeForm
      })
    ]
  });
};
var SectionTitle = ({ children }) => /* @__PURE__ */ jsx("h3", {
  className: "text-muted-foreground text-sm font-medium tracking-wide uppercase",
  children
});
var ServerCard = () => {
  return /* @__PURE__ */ jsx(McpServerPrimitive.Root, {
    asChild: true,
    children: /* @__PURE__ */ jsxs("div", {
      className: cn2("aui-mcp-server-card flex flex-col gap-2 rounded-md border p-3", "data-[connection-state=error]:border-destructive/40"),
      children: [
        /* @__PURE__ */ jsxs("div", {
          className: "flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsx(ServerAvatar, {}),
            /* @__PURE__ */ jsxs("div", {
              className: "flex min-w-0 flex-1 flex-col",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "truncate text-sm font-medium",
                  children: /* @__PURE__ */ jsx(McpServerPrimitive.Name, {})
                }),
                /* @__PURE__ */ jsx(StatusLine, {})
              ]
            }),
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx(ServerActions, {}),
                /* @__PURE__ */ jsx(McpServerPrimitive.RemoveButton, {
                  asChild: true,
                  children: /* @__PURE__ */ jsx(Button2, {
                    variant: "ghost",
                    size: "icon",
                    "aria-label": "Remove",
                    children: /* @__PURE__ */ jsx(Trash2Icon, {
                      "aria-hidden": "true"
                    })
                  })
                })
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsx(ServerError, {}),
        /* @__PURE__ */ jsx(ServerAnnouncement, {})
      ]
    })
  });
};
var ServerAvatar = () => {
  const icon = useAuiState4((s) => s.mcpServer.icon ?? null);
  const name = useAuiState4((s) => s.mcpServer.name);
  return /* @__PURE__ */ jsx("div", {
    className: "bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md border",
    children: icon ? /* @__PURE__ */ jsx("img", {
      src: icon,
      alt: name,
      className: "size-full object-cover"
    }) : /* @__PURE__ */ jsx(ServerIcon, {
      "aria-hidden": "true",
      className: "size-4 shrink-0"
    })
  });
};
var STATUS_BADGE = {
  connected: { variant: "success" },
  connecting: { variant: "outline" },
  authRequired: { variant: "outline", tone: "warning" },
  authPending: { variant: "outline", tone: "warning" },
  error: { variant: "destructive" },
  disconnected: { variant: "outline" }
};
var StatusLine = () => {
  const status = useAuiState4((s) => s.mcpServer.connectionState);
  const label = STATUS_LABEL[status];
  return /* @__PURE__ */ jsx("div", {
    className: "text-muted-foreground flex items-center gap-1.5 text-sm",
    children: /* @__PURE__ */ jsxs(Badge2, {
      ...STATUS_BADGE[status],
      children: [
        status === "connecting" && /* @__PURE__ */ jsx(DecorativeSpinner, {}),
        label
      ]
    })
  });
};
var ServerAnnouncement = () => {
  const announcement = useServerAnnouncement();
  return /* @__PURE__ */ jsx("div", {
    role: "status",
    className: "sr-only",
    children: announcement
  });
};
var ServerError = () => {
  const message = useAuiState4((s) => s.mcpServer.lastError?.message ?? null);
  if (!message)
    return null;
  return /* @__PURE__ */ jsxs("div", {
    className: "border-destructive/40 bg-destructive/5 text-destructive flex items-start gap-2 rounded-md border px-2 py-1.5 text-sm",
    children: [
      /* @__PURE__ */ jsx(RowIcon, {
        children: /* @__PURE__ */ jsx(ShieldAlertIcon, {
          "aria-hidden": "true",
          className: "size-3.5"
        })
      }),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 break-words",
        children: message
      })
    ]
  });
};
var ServerActions = () => {
  const { actionRef, onActionFocus } = useServerActionFocus();
  return /* @__PURE__ */ jsxs("div", {
    className: "flex flex-wrap gap-2",
    onFocus: (e) => onActionFocus(e.target),
    children: [
      /* @__PURE__ */ jsx(McpServerPrimitive.ConnectButton, {
        ref: actionRef,
        asChild: true,
        children: /* @__PURE__ */ jsxs(AnalyticsNamedButton, {
          component: "ServerActions",
          type: "button",
          size: "sm",
          className: "aui-mcp-server-connect",
          children: [
            /* @__PURE__ */ jsx(PlugZapIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Connect"
          ]
        })
      }),
      /* @__PURE__ */ jsx(McpServerPrimitive.OAuthLink, {
        asChild: true,
        children: /* @__PURE__ */ jsxs(AnalyticsLink, {
          component: "ServerActions",
          className: cn2(buttonVariants2({ size: "sm" }), "aui-mcp-server-authorize"),
          children: [
            /* @__PURE__ */ jsx(KeyRoundIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Authorize"
          ]
        })
      }),
      /* @__PURE__ */ jsx(McpServerPrimitive.DisconnectButton, {
        ref: actionRef,
        asChild: true,
        children: /* @__PURE__ */ jsxs(AnalyticsNamedButton, {
          component: "ServerActions",
          type: "button",
          size: "sm",
          className: "aui-mcp-server-disconnect",
          children: [
            /* @__PURE__ */ jsx(UnplugIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Disconnect"
          ]
        })
      })
    ]
  });
};
var AddServerForm = ({ onClose }) => {
  const formId = useId();
  const [hasFieldError, setHasFieldError] = useState3(false);
  const fieldIds = {
    name: `${formId}-name`,
    url: `${formId}-url`,
    auth: `${formId}-auth`,
    bearerToken: `${formId}-bearer-token`,
    scopes: `${formId}-scopes`
  };
  return /* @__PURE__ */ jsx(McpAddFormPrimitive.Root, {
    onSubmitted: onClose,
    onCancel: onClose,
    children: /* @__PURE__ */ jsxs("div", {
      className: "aui-mcp-add-form flex flex-col gap-3 rounded-md border p-3",
      children: [
        /* @__PURE__ */ jsxs("div", {
          className: "flex items-center justify-between",
          children: [
            /* @__PURE__ */ jsx("h4", {
              className: "text-sm font-medium",
              children: "New server"
            }),
            /* @__PURE__ */ jsx(McpAddFormPrimitive.Cancel, {
              asChild: true,
              children: /* @__PURE__ */ jsx(Button2, {
                type: "button",
                variant: "ghost",
                size: "icon",
                "aria-label": "Close form",
                children: /* @__PURE__ */ jsx(XIcon, {
                  "aria-hidden": "true"
                })
              })
            })
          ]
        }),
        /* @__PURE__ */ jsx(FormRow, {
          label: "Name",
          htmlFor: fieldIds.name,
          children: /* @__PURE__ */ jsx(McpAddFormPrimitive.NameField, {
            autoFocus: true,
            id: fieldIds.name,
            asChild: true,
            children: /* @__PURE__ */ jsx(McpTextField, {
              placeholder: "My MCP server",
              onInvalidChange: setHasFieldError
            })
          })
        }),
        /* @__PURE__ */ jsx(FormRow, {
          label: "URL",
          htmlFor: fieldIds.url,
          children: /* @__PURE__ */ jsx(McpAddFormPrimitive.UrlField, {
            id: fieldIds.url,
            asChild: true,
            children: /* @__PURE__ */ jsx(McpTextField, {
              placeholder: "https://example.com/mcp",
              onInvalidChange: setHasFieldError
            })
          })
        }),
        /* @__PURE__ */ jsx(FormRow, {
          label: "Auth",
          htmlFor: fieldIds.auth,
          children: /* @__PURE__ */ jsx(McpAddFormPrimitive.AuthSelect, {
            id: fieldIds.auth,
            asChild: true,
            children: /* @__PURE__ */ jsx(McpAuthSelect, {})
          })
        }),
        /* @__PURE__ */ jsx(McpAddFormPrimitive.AuthFields, {
          children: ({ authType }) => authType === "bearer" ? /* @__PURE__ */ jsx(FormRow, {
            label: "Bearer token",
            htmlFor: fieldIds.bearerToken,
            children: /* @__PURE__ */ jsx(McpAddFormPrimitive.BearerTokenField, {
              id: fieldIds.bearerToken,
              asChild: true,
              children: /* @__PURE__ */ jsx(McpTextField, {
                onInvalidChange: setHasFieldError
              })
            })
          }) : authType === "oauth" ? /* @__PURE__ */ jsx(FormRow, {
            label: "OAuth scopes",
            htmlFor: fieldIds.scopes,
            children: /* @__PURE__ */ jsx(McpAddFormPrimitive.ScopesField, {
              id: fieldIds.scopes,
              asChild: true,
              children: /* @__PURE__ */ jsx(Input2, {})
            })
          }) : null
        }),
        !hasFieldError && /* @__PURE__ */ jsx(McpAddFormPrimitive.Error, {
          className: "text-destructive text-sm"
        }),
        /* @__PURE__ */ jsxs("div", {
          className: "flex justify-end gap-2",
          children: [
            /* @__PURE__ */ jsx(McpAddFormPrimitive.Cancel, {
              asChild: true,
              children: /* @__PURE__ */ jsxs(Button2, {
                type: "button",
                variant: "outline",
                children: [
                  /* @__PURE__ */ jsx(XIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  }),
                  "Cancel"
                ]
              })
            }),
            /* @__PURE__ */ jsx(McpAddFormPrimitive.Submit, {
              asChild: true,
              children: /* @__PURE__ */ jsxs(Button2, {
                type: "submit",
                children: [
                  /* @__PURE__ */ jsx(PlusIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  }),
                  "Add server"
                ]
              })
            })
          ]
        })
      ]
    })
  });
};
var FormRow = ({ label, htmlFor, children }) => /* @__PURE__ */ jsxs("div", {
  className: "flex flex-col gap-1.5",
  children: [
    /* @__PURE__ */ jsx(Label2, {
      htmlFor,
      children: label
    }),
    /* @__PURE__ */ jsx("div", {
      className: "flex flex-col gap-2",
      children
    })
  ]
});

export { McpConfigDialog2 };
