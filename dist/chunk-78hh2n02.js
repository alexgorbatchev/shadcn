import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  useResolvedPortalContainer
} from "./chunk-9t5h5ps3.js";
import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  Input2
} from "./chunk-r3fy6t6k.js";
import {
  Skeleton2
} from "./chunk-fn26g8xg.js";

// src/components/assistant-ui/hooks/useThreadListGroups.ts
import { useMemo } from "react";
import { useAuiState } from "@assistant-ui/react";

// src/components/assistant-ui/utils/groupThreads.ts
function groupThreads(threadIds, threadItems, searchQuery, startOfToday) {
  const query = searchQuery.trim().toLowerCase();
  const itemsById = new Map(threadItems.map((item) => [item.id, item]));
  const dates = threadIds.map((id) => itemsById.get(id)?.lastMessageAt);
  const filteredIndices = threadIds.map((id, index) => ({ id, index })).filter(({ id }) => !query || (itemsById.get(id)?.title || "New Chat").toLowerCase().includes(query)).map(({ index }) => index);
  if (startOfToday === undefined || !filteredIndices.some((index) => dates[index])) {
    return { threadIds, filteredIndices, groups: null };
  }
  const yesterday = new Date(startOfToday);
  yesterday.setDate(yesterday.getDate() - 1);
  const startOfYesterday = yesterday.getTime();
  const time = (index) => dates[index]?.getTime() ?? Number.MAX_SAFE_INTEGER;
  const sorted = [...filteredIndices].sort((a, b) => time(b) - time(a));
  const groups = [];
  for (const index of sorted) {
    const date = dates[index];
    const label = !date || date.getTime() >= startOfToday ? "Today" : date.getTime() >= startOfYesterday ? "Yesterday" : "Earlier";
    const lastGroup = groups[groups.length - 1];
    if (lastGroup?.label === label)
      lastGroup.indices.push(index);
    else
      groups.push({ label, indices: [index] });
  }
  return { threadIds, filteredIndices, groups };
}

// src/components/assistant-ui/hooks/useStartOfToday.ts
import { useSyncExternalStore } from "react";
function subscribeToNextDay(onDayChange) {
  let timeout;
  function scheduleNextDay() {
    const now = new Date;
    const startOfTomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
    timeout = window.setTimeout(() => {
      onDayChange();
      scheduleNextDay();
    }, startOfTomorrow - now.getTime());
  }
  scheduleNextDay();
  return () => window.clearTimeout(timeout);
}
function getStartOfToday() {
  const now = new Date;
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}
function getServerStartOfToday() {
  return;
}
function useStartOfToday() {
  return useSyncExternalStore(subscribeToNextDay, getStartOfToday, getServerStartOfToday);
}

// src/components/assistant-ui/hooks/useThreadListGroups.ts
function useThreadListGroups2(searchQuery = "") {
  const threadIds = useAuiState((state) => state.threads.threadIds);
  const threadItems = useAuiState((state) => state.threads.threadItems);
  const startOfToday = useStartOfToday();
  return useMemo(() => groupThreads(threadIds, threadItems, searchQuery, startOfToday), [threadIds, threadItems, searchQuery, startOfToday]);
}

// src/components/assistant-ui/native/ThreadList.tsx
import {
  AuiIf,
  ThreadListItemMorePrimitive,
  ThreadListItemPrimitive,
  ThreadListPrimitive,
  useAui,
  useAuiState as useAuiState2
} from "@assistant-ui/react";
import {
  ArchiveIcon,
  Loader2Icon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon
} from "lucide-react";
import { forwardRef, Fragment, useEffect, useRef, useState } from "react";
import { jsx, jsxs, Fragment as Fragment2 } from "react/jsx-runtime";
function ThreadList3() {
  const [search, setSearch] = useState("");
  const hasThreads = useAuiState2((s) => s.threads.threadIds.length > 0);
  return /* @__PURE__ */ jsxs(ThreadListRoot2, {
    children: [
      /* @__PURE__ */ jsx(ThreadListNew2, {}),
      hasThreads && /* @__PURE__ */ jsx(ThreadListSearch2, {
        value: search,
        onValueChange: setSearch
      }),
      /* @__PURE__ */ jsx(ThreadListItems2, {
        searchQuery: hasThreads ? search : ""
      })
    ]
  });
}
var ThreadListSearch2 = forwardRef(function ThreadListSearch({ value, onValueChange, ...props }, ref) {
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "aui_thread-list-search",
    className: "relative px-0.5 py-1",
    children: [
      /* @__PURE__ */ jsx(SearchIcon, {
        "aria-hidden": "true",
        className: "size-4 shrink-0 text-muted-foreground"
      }),
      /* @__PURE__ */ jsx(Input2, {
        ref,
        type: "search",
        value,
        onChange: (event) => onValueChange(event.target.value),
        "aria-label": "Search threads",
        placeholder: "Search threads",
        ...props
      })
    ]
  });
});
ThreadListSearch2.displayName = "ThreadListSearch";
function ThreadListRoot2({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(ThreadListPrimitive.Root, {
    "data-slot": "aui_thread-list-root",
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      className: cn2("flex flex-col gap-0.5", className)
    })
  });
}
function ThreadListItems2({ className, searchQuery = "", ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "aui_thread-list-items",
    className: cn2("flex flex-col gap-0.5", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(AuiIf, {
        condition: (s) => s.threads.isLoading,
        children: /* @__PURE__ */ jsx(ThreadListSkeleton, {})
      }),
      /* @__PURE__ */ jsx(AuiIf, {
        condition: (s) => !s.threads.isLoading,
        children: /* @__PURE__ */ jsx(ThreadListItemGroups, {
          searchQuery
        })
      })
    ]
  });
}
var ThreadListItemGroups = ({ searchQuery = "" }) => {
  const { threadIds, filteredIndices, groups } = useThreadListGroups2(searchQuery);
  const query = searchQuery.trim();
  if (query && filteredIndices.length === 0) {
    return /* @__PURE__ */ jsx("div", {
      "data-slot": "aui_thread-list-empty",
      className: "text-muted-foreground px-2.5 py-4 text-sm",
      children: "No threads found"
    });
  }
  if (!groups) {
    return filteredIndices.map((index) => /* @__PURE__ */ jsx(ThreadListPrimitive.ItemByIndex, {
      index,
      components: { ThreadListItem: ThreadListItem2 }
    }, threadIds[index]));
  }
  return groups.map((group) => /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx("div", {
        "data-slot": "aui_thread-list-group-label",
        className: "text-muted-foreground px-2.5 pt-3 pb-1 text-sm font-medium",
        children: group.label
      }),
      group.indices.map((index) => /* @__PURE__ */ jsx(ThreadListPrimitive.ItemByIndex, {
        index,
        components: { ThreadListItem: ThreadListItem2 }
      }, threadIds[index]))
    ]
  }, group.label));
};
var ThreadListNew2 = forwardRef(({ className, labelClassName, children, ...props }, ref) => {
  return /* @__PURE__ */ jsx(ThreadListPrimitive.New, {
    asChild: true,
    children: /* @__PURE__ */ jsx(Button2, {
      ref,
      variant: "ghost",
      className,
      "data-slot": "aui_thread-list-new",
      ...props,
      children: children ?? /* @__PURE__ */ jsxs(Fragment2, {
        children: [
          /* @__PURE__ */ jsx(PlusIcon, {
            "aria-hidden": "true",
            className: "size-4 shrink-0"
          }),
          /* @__PURE__ */ jsx("span", {
            "data-slot": "aui_thread-list-new-label",
            className: cn2("whitespace-nowrap", labelClassName),
            children: "New Thread"
          })
        ]
      })
    })
  });
});
ThreadListNew2.displayName = "ThreadListNew";
var ThreadListSkeleton = () => {
  return /* @__PURE__ */ jsx("div", {
    role: "status",
    "aria-label": "Loading threads",
    className: "flex flex-col gap-0.5",
    children: Array.from({ length: 5 }, (_, i) => /* @__PURE__ */ jsx("div", {
      "aria-hidden": "true",
      "data-slot": "aui_thread-list-skeleton-wrapper",
      className: "flex h-control-sm items-center px-2.5",
      children: /* @__PURE__ */ jsx(Skeleton2, {
        "data-slot": "aui_thread-list-skeleton",
        className: "h-3 w-full"
      })
    }, i))
  });
};
function ThreadListItem2() {
  const isRunning = useAuiState2((s) => s.threadListItem.isRunning);
  const [isRenaming, setIsRenaming] = useState(false);
  const triggerRef = useRef(null);
  const restoreFocusRef = useRef(false);
  useEffect(() => {
    if (isRenaming || !restoreFocusRef.current)
      return;
    restoreFocusRef.current = false;
    triggerRef.current?.focus();
  }, [isRenaming]);
  return /* @__PURE__ */ jsxs(ThreadListItemPrimitive.Root, {
    "data-slot": "aui_thread-list-item",
    render: /* @__PURE__ */ jsx("div", {
      className: "group hover:bg-muted focus-visible:bg-muted data-active:bg-muted has-focus-visible:bg-muted has-data-[state=open]:bg-muted relative flex h-[max(var(--spacing-control-sm),var(--ag-target-min))] items-center rounded-md transition-colors focus-visible:outline-none"
    }),
    children: [
      isRenaming ? /* @__PURE__ */ jsx(ThreadListItemRename, {
        onDone: (restoreFocus) => {
          restoreFocusRef.current = restoreFocus;
          setIsRenaming(false);
        }
      }) : /* @__PURE__ */ jsxs(ThreadListItemPrimitive.Trigger, {
        ref: triggerRef,
        "data-slot": "aui_thread-list-item-trigger",
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "ThreadListItem",
          className: "focus-visible:ring-ring/50 flex h-full min-w-0 flex-1 items-center rounded-md px-2.5 text-start text-sm outline-none group-hover:pe-9 group-has-focus-visible:pe-9 group-has-data-[state=open]:pe-9 group-data-active:pe-9 focus-visible:ring-1"
        }),
        children: [
          isRunning && /* @__PURE__ */ jsx(Loader2Icon, {
            "aria-hidden": "true",
            className: "size-3.5 shrink-0 text-muted-foreground animate-spin motion-reduce:animate-none"
          }),
          /* @__PURE__ */ jsx("span", {
            "data-slot": "aui_thread-list-item-title",
            className: "min-w-0 flex-1 truncate",
            children: /* @__PURE__ */ jsx(ThreadListItemPrimitive.Title, {
              fallback: "New Chat"
            })
          }),
          isRunning && /* @__PURE__ */ jsx("span", {
            className: "sr-only",
            children: "Running"
          })
        ]
      }),
      /* @__PURE__ */ jsx(ThreadListItemMore, {
        onRename: () => setIsRenaming(true)
      })
    ]
  });
}
var ThreadListItemRename = ({ onDone }) => {
  const aui = useAui();
  const title = useAuiState2((s) => s.threadListItem.title) ?? "";
  const [value, setValue] = useState(title);
  const inputRef = useRef(null);
  const settledRef = useRef(false);
  const keyboardActionRef = useRef(null);
  useEffect(() => {
    inputRef.current?.select();
  }, []);
  const commit = (restoreFocus) => {
    if (settledRef.current)
      return;
    settledRef.current = true;
    const next = value.trim();
    if (!next || next === title) {
      onDone(restoreFocus);
      return;
    }
    Promise.resolve().then(() => aui.threadListItem.rename(next)).then(() => onDone(restoreFocus), () => {
      settledRef.current = false;
      if (restoreFocus)
        inputRef.current?.focus();
    });
  };
  const cancel = () => {
    if (settledRef.current)
      return;
    settledRef.current = true;
    onDone(true);
  };
  return /* @__PURE__ */ jsx(Input2, {
    ref: inputRef,
    autoFocus: true,
    "data-slot": "aui_thread-list-item-rename",
    "aria-label": "Rename thread",
    value,
    onChange: (event) => setValue(event.target.value),
    onBlur: () => {
      if (keyboardActionRef.current === "cancel")
        cancel();
      else
        commit(keyboardActionRef.current === "commit");
      keyboardActionRef.current = null;
    },
    onKeyDown: (event) => {
      if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
        return;
      if (event.key === "Enter") {
        event.preventDefault();
        keyboardActionRef.current = "commit";
        event.currentTarget.blur();
      } else if (event.key === "Escape") {
        event.preventDefault();
        keyboardActionRef.current = "cancel";
        event.currentTarget.blur();
      }
    }
  });
};
var ThreadListItemMore = ({ onRename }) => {
  const { container: portalContainer, isReady: isPortalReady } = useResolvedPortalContainer();
  const density = useDensity();
  const renameRequested = useRef(false);
  return /* @__PURE__ */ jsxs(ThreadListItemMorePrimitive.Root, {
    sharedFocusGroup: true,
    children: [
      /* @__PURE__ */ jsx(ThreadListItemMorePrimitive.Trigger, {
        asChild: true,
        children: /* @__PURE__ */ jsxs(Button2, {
          variant: "ghost",
          "data-slot": "aui_thread-list-item-more",
          children: [
            /* @__PURE__ */ jsx(MoreHorizontalIcon, {
              "aria-hidden": "true",
              className: "size-3.5 shrink-0"
            }),
            /* @__PURE__ */ jsx("span", {
              className: "sr-only",
              children: "More options"
            })
          ]
        })
      }),
      isPortalReady && /* @__PURE__ */ jsx(ThreadListItemMorePrimitive.Content, {
        onCloseAutoFocus: (event) => {
          if (!renameRequested.current)
            return;
          event.preventDefault();
          renameRequested.current = false;
          onRename();
        },
        "data-density": density,
        side: "right",
        align: "start",
        sideOffset: 6,
        "data-slot": "aui_thread-list-item-more-content",
        asChild: true,
        portalProps: { container: portalContainer },
        children: /* @__PURE__ */ jsxs("div", {
          className: "bg-popover text-popover-foreground data-[state=open]:fade-in-0  data-[state=open]:animate-in data-[state=closed]:fade-out-0  data-[state=closed]:animate-out data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-32 overflow-hidden rounded-md border p-1.5",
          children: [
            /* @__PURE__ */ jsx(ThreadListItemMorePrimitive.Item, {
              "data-slot": "aui_thread-list-item-more-item",
              onSelect: () => {
                renameRequested.current = true;
              },
              asChild: true,
              children: /* @__PURE__ */ jsxs("div", {
                className: "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none select-none",
                children: [
                  /* @__PURE__ */ jsx(PencilIcon, {
                    "aria-hidden": "true",
                    className: "size-4 shrink-0"
                  }),
                  "Rename"
                ]
              })
            }),
            /* @__PURE__ */ jsx(ThreadListItemPrimitive.Archive, {
              asChild: true,
              children: /* @__PURE__ */ jsx(ThreadListItemMorePrimitive.Item, {
                "data-slot": "aui_thread-list-item-more-item",
                asChild: true,
                children: /* @__PURE__ */ jsxs("div", {
                  className: "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none select-none",
                  children: [
                    /* @__PURE__ */ jsx(ArchiveIcon, {
                      "aria-hidden": "true",
                      className: "size-4 shrink-0"
                    }),
                    "Archive"
                  ]
                })
              })
            }),
            /* @__PURE__ */ jsx(ThreadListItemPrimitive.Delete, {
              asChild: true,
              children: /* @__PURE__ */ jsx(ThreadListItemMorePrimitive.Item, {
                "data-slot": "aui_thread-list-item-more-item",
                asChild: true,
                children: /* @__PURE__ */ jsxs("div", {
                  className: "text-destructive hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10 focus:text-destructive flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none select-none",
                  children: [
                    /* @__PURE__ */ jsx(TrashIcon, {
                      "aria-hidden": "true",
                      className: "size-4 shrink-0"
                    }),
                    "Delete"
                  ]
                })
              })
            })
          ]
        })
      })
    ]
  });
};

export { useThreadListGroups2, ThreadList3, ThreadListSearch2, ThreadListRoot2, ThreadListItems2, ThreadListNew2, ThreadListItem2 };
