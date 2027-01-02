import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  IconText2
} from "./chunk-z3wcfch9.js";
import {
  StatusDot2
} from "./chunk-751gpw7c.js";
import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  useAnalyticsInput
} from "./chunk-gthhk560.js";
import {
  useResolvedPortalContainer
} from "./chunk-k1hwr3hr.js";
import {
  useDensity
} from "./chunk-rjjwytbx.js";
import {
  TooltipProvider2,
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  TooltipIconButton2
} from "./chunk-sdepjs7q.js";
import {
  UserMessageAttachments2,
  ComposerAttachments3,
  ComposerAddAttachment2
} from "./chunk-2etfw7bd.js";
import {
  getFileHref,
  File2
} from "./chunk-2t74a2a9.js";
import {
  ThreadFollowupSuggestions2
} from "./chunk-773vgg68.js";
import {
  Image2
} from "./chunk-9c7e1d2b.js";
import {
  MarkdownText2
} from "./chunk-pt4n0yf8.js";
import {
  ReasoningTrigger2
} from "./chunk-qmebmj8z.js";
import {
  ReasoningContent2
} from "./chunk-q3ej76dc.js";
import {
  ReasoningText2
} from "./chunk-mzsgfr9r.js";
import {
  ReasoningRoot2,
  Reasoning2
} from "./chunk-jt3ek33p.js";
import {
  ToolFallback2
} from "./chunk-9qp6ggnj.js";
import {
  ToolGroupRoot2,
  ToolGroupTrigger2,
  ToolGroupContent2
} from "./chunk-agyq9v6k.js";
import {
  UserBubble
} from "./chunk-b54mtn38.js";
import {
  Skeleton2
} from "./chunk-y6x1gerz.js";

// src/components/analytics/AnalyticsTextarea.tsx
import { jsx } from "react/jsx-runtime";
function AnalyticsTextarea({ component, analytics, ...props }) {
  const handlers = useAnalyticsInput(component, analytics, props);
  return /* @__PURE__ */ jsx("textarea", {
    ...props,
    ...handlers
  });
}

// src/components/assistant-ui/native/Thread.tsx
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import {
  ActionBarMorePrimitive,
  ActionBarPrimitive,
  AuiIf,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  groupPartByType,
  MessagePrimitive,
  SuggestionPrimitive,
  ThreadPrimitive,
  useAuiEvent,
  useAuiState
} from "@assistant-ui/react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  AudioLinesIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CopyIcon,
  DownloadIcon,
  MicIcon,
  MoreHorizontalIcon,
  PencilIcon,
  PhoneIcon,
  RefreshCwIcon,
  SquareIcon,
  PlayIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  XIcon
} from "lucide-react";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef
} from "react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var shouldShowComposerResume = (s) => !!s.thread.canResume && s.composer.type === "thread" && s.composer.isEmpty;
var reasoningDuration = (timing) => timing?.completedAt === undefined ? undefined : Math.round((timing.completedAt - timing.startedAt) / 1000);
var messageGroupBy = groupPartByType({
  reasoning: ["group-chainOfThought", "group-reasoning"],
  "tool-call": ["group-chainOfThought", "group-tool"],
  "standalone-tool-call": []
});
var TASK_GROUP_PATH = ["group-chainOfThought", "group-task"];
var taskAwareGroupBy = (part, context) => {
  const path = messageGroupBy(part, context);
  return part.type === "tool-call" && part.messages !== undefined && path.length > 0 && !context?.toolUIs?.[part.toolName]?.length ? TASK_GROUP_PATH : path;
};
var EMPTY_COMPONENTS = {};
var OPENING_SETTLE_MS = 300;
var ThreadComponentsContext = createContext(EMPTY_COMPONENTS);
var isNewChatView = (s) => s.thread.messages.length === 0 && (!s.thread.isLoading || s.threads.isLoading);
var isHistoryLoadingView = (s) => s.thread.messages.length === 0 && s.thread.isLoading && !s.thread.isDisabled && !s.threads.isLoading;
var ThreadHistorySkeleton = () => /* @__PURE__ */ jsxs("div", {
  "data-slot": "aui_thread-history-skeleton",
  role: "status",
  className: "animate-in fade-in fill-mode-both flex flex-col gap-y-6 [animation-delay:150ms] [animation-duration:200ms]",
  children: [
    /* @__PURE__ */ jsx2("span", {
      className: "sr-only",
      children: "Loading conversation"
    }),
    /* @__PURE__ */ jsx2(Skeleton2, {
      className: "h-3 w-full"
    }),
    /* @__PURE__ */ jsxs("div", {
      className: "flex flex-col gap-y-2",
      children: [
        /* @__PURE__ */ jsx2(Skeleton2, {
          className: "h-3 w-full"
        }),
        /* @__PURE__ */ jsx2(Skeleton2, {
          className: "h-3 w-full"
        }),
        /* @__PURE__ */ jsx2(Skeleton2, {
          className: "h-3 w-full"
        })
      ]
    }),
    /* @__PURE__ */ jsx2(Skeleton2, {
      className: "h-3 w-full"
    }),
    /* @__PURE__ */ jsxs("div", {
      className: "flex flex-col gap-y-2",
      children: [
        /* @__PURE__ */ jsx2(Skeleton2, {
          className: "h-3 w-full"
        }),
        /* @__PURE__ */ jsx2(Skeleton2, {
          className: "h-3 w-full"
        })
      ]
    })
  ]
});
function Thread2({
  components = EMPTY_COMPONENTS,
  autoFocus = true,
  emptyComposerPosition = "center",
  viewportProps,
  composerInputRef,
  composerHeader
}) {
  const isEmpty = useAuiState(isNewChatView);
  return /* @__PURE__ */ jsx2(ThreadComponentsContext.Provider, {
    value: components,
    children: /* @__PURE__ */ jsx2(ThreadRoot, {
      isEmpty,
      autoFocus,
      emptyComposerPosition,
      viewportProps,
      composerInputRef,
      composerHeader
    })
  });
}
var ThreadRoot = ({
  isEmpty,
  autoFocus,
  emptyComposerPosition,
  viewportProps,
  composerInputRef,
  composerHeader
}) => {
  const { Welcome = ThreadWelcome } = useContext(ThreadComponentsContext);
  const isCentered = isEmpty && emptyComposerPosition === "center";
  const isTouch = useDensity() === "touch";
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const footerRef = useRef(null);
  const mergedViewportRef = useMergedRefs(viewportRef, viewportProps?.ref);
  const stopOpeningRef = useRef(() => {
    return;
  });
  useAuiEvent("thread.runStart", () => stopOpeningRef.current());
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    const footer = footerRef.current;
    if (!viewport || !content || !footer)
      return;
    let previousEnd = 0;
    let previousFooterHeight;
    let previousHeight = 0;
    let isOpening = !isEmpty && viewportProps?.scrollToBottomOnInitialize !== false;
    let settled;
    const stopOpening = () => {
      isOpening = false;
      clearTimeout(settled);
    };
    stopOpeningRef.current = stopOpening;
    const measure = () => {
      const short = viewport.clientHeight <= 160;
      viewport.toggleAttribute("data-short-viewport", short);
      const footerHeight = footer.offsetHeight;
      const isDocked = viewport.clientHeight - footerHeight >= (isEmpty ? 0 : 52);
      viewport.toggleAttribute("data-composer-docked", isDocked);
      viewport.style.setProperty("--thread-footer-inset", isDocked ? `${footerHeight}px` : "0px");
      const end = viewport.scrollHeight - viewport.clientHeight;
      const composerGrew = short && previousFooterHeight !== undefined && footerHeight !== previousFooterHeight;
      const panelShrank = viewport.clientHeight < previousHeight;
      if ((composerGrew || panelShrank) && !isEmpty && viewportProps?.autoScroll !== false && viewport.scrollTop >= previousEnd - 1) {
        viewport.scrollTop = end;
      }
      if (isOpening && end !== previousEnd) {
        viewport.scrollTop = end;
        clearTimeout(settled);
        settled = setTimeout(stopOpening, OPENING_SETTLE_MS);
      }
      previousEnd = end;
      previousFooterHeight = footerHeight;
      previousHeight = viewport.clientHeight;
    };
    const revealFocus = () => {
      const focused = content.ownerDocument.activeElement;
      if (!focused || !content.contains(focused) || !focused.matches(":focus-visible"))
        return;
      const inFooter = footer.contains(focused);
      const docked = viewport.hasAttribute("data-composer-docked");
      const viewportRect = viewport.getBoundingClientRect();
      const top = viewportRect.top + 4;
      const bottom = (docked && !inFooter ? footer.getBoundingClientRect().top : viewportRect.bottom) - 4;
      const shell = inFooter && !docked ? focused.closest('[data-slot="aui_composer-shell"]') : null;
      const target = (shell && shell.getBoundingClientRect().height <= bottom - top ? shell : focused).getBoundingClientRect();
      if (target.top < top || target.bottom > bottom) {
        viewport.scrollBy({
          top: target.top < top ? target.top - top : target.bottom - bottom,
          behavior: "instant"
        });
      }
    };
    let trackFocus = false;
    let frame = 0;
    const onFocus = () => {
      trackFocus = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(revealFocus);
    };
    const onScrollGesture = () => {
      stopOpening();
      trackFocus = false;
      cancelAnimationFrame(frame);
    };
    measure();
    const observer = new ResizeObserver(() => {
      measure();
      if (trackFocus)
        revealFocus();
    });
    observer.observe(viewport);
    observer.observe(content);
    observer.observe(footer);
    const viewportStyles = new MutationObserver(() => {
      if (trackFocus)
        revealFocus();
    });
    viewportStyles.observe(viewport, { attributes: true, attributeFilter: ["style"] });
    content.addEventListener("focusin", onFocus);
    viewport.addEventListener("wheel", onScrollGesture, { passive: true });
    viewport.addEventListener("pointerdown", onScrollGesture);
    viewport.addEventListener("keydown", stopOpening);
    return () => {
      stopOpening();
      cancelAnimationFrame(frame);
      observer.disconnect();
      viewportStyles.disconnect();
      content.removeEventListener("focusin", onFocus);
      viewport.removeEventListener("wheel", onScrollGesture);
      viewport.removeEventListener("pointerdown", onScrollGesture);
      viewport.removeEventListener("keydown", stopOpening);
    };
  }, [isEmpty, viewportProps?.autoScroll, viewportProps?.scrollToBottomOnInitialize]);
  return /* @__PURE__ */ jsxs(ThreadPrimitive.Root, {
    render: /* @__PURE__ */ jsx2("div", {
      className: cn2("aui-root aui-thread-root bg-background @container relative isolate flex h-full min-h-0 flex-col", "[--thread-max-width:704px] [--composer-radius:var(--radius-md)] [--composer-padding:6px]")
    }),
    children: [
      /* @__PURE__ */ jsx2(ThreadPrimitive.Viewport, {
        turnAnchor: "top",
        ...viewportProps,
        ref: mergedViewportRef,
        "data-slot": "aui_thread-viewport",
        render: /* @__PURE__ */ jsx2("div", {
          className: "peer/thread-viewport group/thread-viewport relative flex min-h-0 flex-1 flex-col overflow-auto outline-none scroll-pt-4 scroll-fade-y [--scroll-fade-size:2px] [--scroll-fade-reveal:1rem] focus-visible:mask-none [scroll-padding-bottom:calc(var(--thread-footer-inset,0px)+4px)]"
        }),
        children: /* @__PURE__ */ jsxs("div", {
          ref: contentRef,
          className: cn2("mx-auto flex min-h-full w-full max-w-(--thread-max-width) flex-none flex-col px-1 pt-4 group-data-short-viewport/thread-viewport:pt-2", isTouch ? "pt-2 @2xl:px-4" : "@min-[264px]:px-3 @sm:px-4", isCentered && "justify-center"),
          children: [
            /* @__PURE__ */ jsx2(AuiIf, {
              condition: isNewChatView,
              children: /* @__PURE__ */ jsx2(Welcome, {})
            }),
            /* @__PURE__ */ jsx2(AuiIf, {
              condition: isHistoryLoadingView,
              children: /* @__PURE__ */ jsx2(ThreadHistorySkeleton, {})
            }),
            /* @__PURE__ */ jsx2(ThreadLoadEarlier, {}),
            /* @__PURE__ */ jsx2("div", {
              "data-slot": "aui_message-group",
              className: "mb-3 flex flex-col gap-y-turn pb-1 group-data-short-viewport/thread-viewport:mb-0 group-data-short-viewport/thread-viewport:gap-y-2 empty:hidden",
              children: /* @__PURE__ */ jsx2(ThreadPrimitive.Messages, {
                children: () => /* @__PURE__ */ jsx2(ThreadMessage, {})
              })
            }),
            /* @__PURE__ */ jsx2("div", {
              "aria-hidden": "true",
              className: cn2(!isCentered && "flex-1")
            }),
            /* @__PURE__ */ jsxs(ThreadPrimitive.ViewportFooter, {
              ref: footerRef,
              render: /* @__PURE__ */ jsx2("div", {
                className: cn2("aui-thread-viewport-footer bg-background relative bottom-0 z-10 flex shrink-0 flex-col gap-4 overflow-visible py-1 pb-4 group-data-composer-docked/thread-viewport:sticky group-data-short-viewport/thread-viewport:pb-2 md:pb-6", isTouch && "gap-2 pb-2", !isCentered && "rounded-t-(--composer-radius)")
              }),
              children: [
                /* @__PURE__ */ jsx2(ThreadFollowupSuggestions2, {}),
                /* @__PURE__ */ jsxs("div", {
                  className: cn2("grid grid-cols-[minmax(0,1fr)] items-end", !isEmpty && "mx-2 gap-1 has-[>button:enabled]:grid-cols-[minmax(0,1fr)_44px]"),
                  children: [
                    /* @__PURE__ */ jsx2(Composer, {
                      autoFocus,
                      header: composerHeader,
                      inputRef: composerInputRef
                    }),
                    !isEmpty && /* @__PURE__ */ jsx2(ThreadScrollToBottom, {})
                  ]
                }),
                /* @__PURE__ */ jsx2(AuiIf, {
                  condition: (s) => isNewChatView(s) && s.composer.isEmpty,
                  children: /* @__PURE__ */ jsx2(ThreadSuggestions, {})
                })
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsx2("div", {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 hidden outline-1 -outline-offset-1 outline-muted-foreground peer-focus-visible/thread-viewport:block"
      })
    ]
  });
};
var ThreadMessage = () => {
  const { AssistantMessage: AssistantMessageComponent = AssistantMessage } = useContext(ThreadComponentsContext);
  const role = useAuiState((s) => s.message.role);
  const isEditing = useAuiState((s) => s.message.composer.isEditing);
  const isSpoken = useAuiState((s) => s.message.metadata.modality === "voice");
  if (isEditing)
    return /* @__PURE__ */ jsx2(EditComposer, {});
  if (isSpoken)
    return /* @__PURE__ */ jsx2(SpokenMessage, {});
  if (role === "user")
    return /* @__PURE__ */ jsx2(UserMessage, {});
  return /* @__PURE__ */ jsx2(AssistantMessageComponent, {});
};
var useVoiceRunPosition = () => useAuiState((s) => {
  const before = s.thread.messages[s.message.index - 1]?.metadata.modality === "voice";
  const after = s.thread.messages[s.message.index + 1]?.metadata.modality === "voice";
  if (before)
    return after ? "middle" : "end";
  return after ? "start" : "single";
});
var SpokenText = ({ text }) => /* @__PURE__ */ jsx2("p", {
  className: "aui-spoken-message-text m-0",
  children: text
});
var SpokenMessage = () => {
  const role = useAuiState((s) => s.message.role);
  const position = useVoiceRunPosition();
  const isSpeaking = useAuiState((s) => s.message.role === "assistant" && s.message.status?.type === "running");
  const opensExchange = position === "start" || position === "single";
  return /* @__PURE__ */ jsxs(MessagePrimitive.Root, {
    "data-slot": "aui_spoken-message-root",
    "data-role": role,
    "data-voice-run": position,
    render: /* @__PURE__ */ jsx2("div", {
      className: cn2("aui-spoken-message bg-muted/40 mx-2 px-3 py-1.5 [contain-intrinsic-size:auto_48px] [content-visibility:auto]", position === "single" && "rounded-md py-2", position === "start" && "rounded-t-xl pt-2", position === "middle" && "-mt-6", position === "end" && "-mt-6 rounded-b-xl pb-2")
    }),
    children: [
      opensExchange && /* @__PURE__ */ jsxs("div", {
        "data-slot": "aui_spoken-exchange-header",
        className: "text-muted-foreground mb-1.5 flex items-start gap-2 text-sm",
        children: [
          /* @__PURE__ */ jsx2(IconSlot2, {
            children: /* @__PURE__ */ jsx2(PhoneIcon, {
              "aria-hidden": "true",
              className: "size-3.5 shrink-0"
            })
          }),
          /* @__PURE__ */ jsx2("span", {
            children: "Voice conversation"
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        "data-slot": "aui_spoken-message-content",
        className: "text-foreground flex items-start gap-2 text-sm leading-relaxed",
        children: [
          /* @__PURE__ */ jsx2(IconSlot2, {
            className: "text-muted-foreground",
            "aria-hidden": true,
            children: role === "user" ? /* @__PURE__ */ jsx2(MicIcon, {
              "aria-hidden": "true",
              className: "size-3.5 shrink-0"
            }) : /* @__PURE__ */ jsx2(AudioLinesIcon, {
              "aria-hidden": "true",
              className: "size-3.5 shrink-0"
            })
          }),
          /* @__PURE__ */ jsx2("span", {
            className: "sr-only",
            children: role === "user" ? "You said" : "Assistant said"
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "min-w-0 flex-1 wrap-break-word",
            children: [
              /* @__PURE__ */ jsx2(MessagePrimitive.Parts, {
                components: { Text: SpokenText }
              }),
              isSpeaking && /* @__PURE__ */ jsx2("span", {
                "data-slot": "aui_spoken-message-indicator",
                role: "status",
                className: "ms-1 animate-pulse",
                "aria-label": "Assistant is speaking",
                children: /* @__PURE__ */ jsx2(StatusDot2, {
                  tone: "muted"
                })
              })
            ]
          }),
          /* @__PURE__ */ jsx2(SpokenActionBar, {})
        ]
      })
    ]
  });
};
var SpokenActionBar = () => {
  return /* @__PURE__ */ jsx2(ActionBarPrimitive.Root, {
    hideWhenRunning: true,
    autohide: "always",
    render: /* @__PURE__ */ jsx2("div", {
      className: "aui-spoken-action-bar text-muted-foreground flex shrink-0 gap-control-gap"
    }),
    children: /* @__PURE__ */ jsx2(ActionBarPrimitive.Copy, {
      asChild: true,
      children: /* @__PURE__ */ jsxs(TooltipIconButton2, {
        tooltip: "Copy",
        children: [
          /* @__PURE__ */ jsx2(AuiIf, {
            condition: (s) => s.message.isCopied,
            children: /* @__PURE__ */ jsx2(CheckIcon, {
              "aria-hidden": "true",
              className: "size-4 shrink-0"
            })
          }),
          /* @__PURE__ */ jsx2(AuiIf, {
            condition: (s) => !s.message.isCopied,
            children: /* @__PURE__ */ jsx2(CopyIcon, {
              "aria-hidden": "true",
              className: "size-4 shrink-0"
            })
          })
        ]
      })
    })
  });
};
var FOCUSABLE_SELECTOR = "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1']):not([disabled])";
var nextFocusable = (start) => {
  for (let element = start.nextElementSibling;element; element = element.nextElementSibling) {
    const target = element.matches(FOCUSABLE_SELECTOR) ? element : element.querySelector(FOCUSABLE_SELECTOR);
    if (target instanceof HTMLElement)
      return target;
  }
  return null;
};
var ThreadLoadEarlier = () => {
  const visible = useAuiState((s) => s.thread.hasEarlier || s.thread.isLoadingEarlier);
  const loading = useAuiState((s) => s.thread.isLoadingEarlier);
  const slotRef = useRef(null);
  const focusedRef = useRef(null);
  useLayoutEffect(() => {
    const focused = focusedRef.current;
    const slot = slotRef.current;
    if (visible || !focused || focused.isConnected || !slot)
      return;
    focusedRef.current = null;
    const active = document.activeElement;
    if (active && active !== document.body)
      return;
    nextFocusable(slot)?.focus();
  }, [visible]);
  return /* @__PURE__ */ jsxs("div", {
    ref: slotRef,
    className: "contents",
    onFocus: (event) => {
      focusedRef.current = event.target;
    },
    children: [
      /* @__PURE__ */ jsx2("span", {
        role: "status",
        className: "sr-only",
        children: loading ? "Loading earlier messages" : ""
      }),
      visible && /* @__PURE__ */ jsx2(ThreadPrimitive.LoadEarlier, {
        asChild: true,
        children: /* @__PURE__ */ jsxs(Button2, {
          variant: "ghost",
          loading,
          "data-slot": "aui_thread-load-earlier",
          children: [
            /* @__PURE__ */ jsx2(ChevronUpIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            /* @__PURE__ */ jsx2("span", {
              className: cn2(loading && "shimmer motion-reduce:animate-none"),
              children: loading ? "Loading earlier messages" : "Load earlier messages"
            })
          ]
        })
      })
    ]
  });
};
var ThreadScrollToBottom = () => {
  return /* @__PURE__ */ jsx2(ThreadPrimitive.ScrollToBottom, {
    asChild: true,
    children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
      tooltip: "Scroll to bottom",
      variant: "default",
      hitArea: "large",
      className: "mb-2 justify-self-center group-data-short-viewport/thread-viewport:mb-0 group-data-short-viewport/thread-viewport:self-center disabled:hidden",
      children: /* @__PURE__ */ jsx2(ArrowDownIcon, {
        "aria-hidden": "true",
        className: "size-4 shrink-0"
      })
    })
  });
};
var ThreadWelcome = () => {
  return /* @__PURE__ */ jsx2("div", {
    className: "aui-thread-welcome-root mb-6 flex flex-col px-2 group-data-short-viewport/thread-viewport:mb-2",
    children: /* @__PURE__ */ jsx2("p", {
      className: "aui-thread-welcome-message-inner fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-2xl font-medium tracking-tight duration-200 group-data-short-viewport/thread-viewport:text-base",
      children: "How can I help you today?"
    })
  });
};
var ThreadSuggestions = () => {
  return /* @__PURE__ */ jsx2("div", {
    className: "aui-thread-welcome-suggestions flex w-full flex-col group-data-short-viewport/thread-viewport:empty:hidden",
    children: /* @__PURE__ */ jsx2(ThreadPrimitive.Suggestions, {
      children: () => /* @__PURE__ */ jsx2(ThreadSuggestionItem, {})
    })
  });
};
var ThreadSuggestionItem = () => {
  return /* @__PURE__ */ jsx2("div", {
    className: "aui-thread-welcome-suggestion-display fade-in slide-in-from-bottom-2 animate-in fill-mode-both duration-200",
    children: /* @__PURE__ */ jsxs(SuggestionPrimitive.Trigger, {
      send: true,
      render: /* @__PURE__ */ jsx2(AnalyticsButton, {
        component: "ThreadSuggestionItem",
        type: "button",
        className: "aui-thread-welcome-suggestion group hover:bg-foreground/[0.03] focus-visible:ring-focus flex w-full items-start gap-2.5 rounded-md px-2 py-2 text-start text-sm transition-colors outline-none focus-visible:ring-(length:--focus-line) motion-reduce:transition-none"
      }),
      children: [
        /* @__PURE__ */ jsx2(IconSlot2, {
          className: "text-muted-foreground transition-colors group-hover:text-foreground motion-reduce:transition-none",
          children: /* @__PURE__ */ jsx2(ChevronRightIcon, {
            "aria-hidden": "true",
            className: "size-4 rtl:rotate-180"
          })
        }),
        /* @__PURE__ */ jsxs("span", {
          className: "min-w-0 flex-1 truncate",
          children: [
            /* @__PURE__ */ jsx2(SuggestionPrimitive.Title, {
              render: /* @__PURE__ */ jsx2("span", {
                className: "aui-thread-welcome-suggestion-text-1 text-foreground"
              })
            }),
            " ",
            /* @__PURE__ */ jsx2(SuggestionPrimitive.Description, {
              render: /* @__PURE__ */ jsx2("span", {
                className: "aui-thread-welcome-suggestion-text-2 text-muted-foreground empty:hidden"
              })
            })
          ]
        })
      ]
    })
  });
};
var Composer = ({ autoFocus, header, inputRef }) => {
  const { ComposerActions } = useContext(ThreadComponentsContext);
  const hasDictation = useAuiState((s) => s.thread.capabilities.dictation);
  const canUseInlineLayout = !ComposerActions && !hasDictation;
  const isTouch = useDensity() === "touch";
  const isInline = isTouch && canUseInlineLayout;
  return /* @__PURE__ */ jsxs(ComposerPrimitive.Root, {
    render: /* @__PURE__ */ jsx2("form", {
      className: "aui-composer-root relative flex w-full flex-col gap-2"
    }),
    children: [
      header,
      /* @__PURE__ */ jsxs(ComposerPrimitive.AttachmentDropzone, {
        render: /* @__PURE__ */ jsx2("div", {
          "data-slot": "aui_composer-shell",
          className: cn2("border-input bg-field ring-focus data-[dragging=true]:border-ring flex w-full cursor-text flex-col gap-2 rounded-(--composer-radius) border p-(--composer-padding) transition-[border-color] has-[>textarea:focus-visible]:border-focus has-[>textarea:focus-visible]:ring-(length:--focus-extra) data-[dragging=true]:border-dashed data-[dragging=true]:bg-[color-mix(in_oklab,var(--color-accent)_50%,var(--color-background))] motion-reduce:transition-none forced-colors:has-[>textarea:focus-visible]:outline-2 forced-colors:has-[>textarea:focus-visible]:outline-solid", canUseInlineLayout && "group-data-short-viewport/thread-viewport:@min-[240px]:grid group-data-short-viewport/thread-viewport:@min-[240px]:grid-cols-[minmax(0,1fr)_auto] group-data-short-viewport/thread-viewport:@min-[240px]:items-end group-data-short-viewport/thread-viewport:@min-[240px]:[&>.aui-composer-attachments]:col-span-full", isInline && "@min-[300px]:grid @min-[300px]:grid-cols-[minmax(0,1fr)_auto] @min-[300px]:items-end @min-[300px]:[&>.aui-composer-attachments]:col-span-full")
        }),
        children: [
          /* @__PURE__ */ jsx2(ComposerAttachments3, {}),
          /* @__PURE__ */ jsx2(ComposerPrimitive.Input, {
            ref: inputRef,
            placeholder: "Send a message...",
            rows: 1,
            autoFocus,
            enterKeyHint: "send",
            "aria-label": "Message input",
            render: /* @__PURE__ */ jsx2(AnalyticsTextarea, {
              component: "Composer",
              className: cn2("aui-composer-input caret-primary placeholder:text-muted-foreground field-sizing-content max-h-48 min-h-10 w-full resize-none bg-transparent px-2.5 py-1 text-lg leading-6 outline-none placeholder-shown:mt-1 placeholder-shown:min-h-9 placeholder-shown:pt-0", canUseInlineLayout && "group-data-short-viewport/thread-viewport:@min-[240px]:mt-0 group-data-short-viewport/thread-viewport:@min-[240px]:min-h-control group-data-short-viewport/thread-viewport:@min-[240px]:px-1 group-data-short-viewport/thread-viewport:@min-[240px]:py-0 group-data-short-viewport/thread-viewport:@min-[240px]:text-sm group-data-short-viewport/thread-viewport:@min-[240px]:leading-5", isTouch && "text-base", isInline && "@min-[300px]:min-h-control @min-[300px]:py-[7px] @min-[300px]:placeholder-shown:mt-0 @min-[300px]:placeholder-shown:min-h-control @min-[300px]:placeholder-shown:pt-[7px]")
            })
          }),
          /* @__PURE__ */ jsx2(ComposerAction, {})
        ]
      })
    ]
  });
};
var ComposerAction = () => {
  const { ComposerActions } = useContext(ThreadComponentsContext);
  const isSending = useAuiState((s) => s.composer.submission !== undefined && !(s.thread.isRunning && s.thread.capabilities.cancel));
  return /* @__PURE__ */ jsxs("div", {
    className: "aui-composer-action-wrapper relative flex flex-wrap items-center justify-between gap-control-gap",
    children: [
      /* @__PURE__ */ jsx2(ComposerAddAttachment2, {}),
      /* @__PURE__ */ jsxs("div", {
        className: "ms-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-control-gap",
        children: [
          ComposerActions && /* @__PURE__ */ jsx2(ComposerActions, {}),
          /* @__PURE__ */ jsxs(AuiIf, {
            condition: (s) => s.thread.capabilities.dictation,
            children: [
              /* @__PURE__ */ jsx2(AuiIf, {
                condition: (s) => s.composer.dictation == null,
                children: /* @__PURE__ */ jsx2(ComposerPrimitive.Dictate, {
                  asChild: true,
                  children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
                    tooltip: "Voice Input",
                    side: "bottom",
                    type: "button",
                    variant: "ghost",
                    "aria-label": "Start Voice Input",
                    children: /* @__PURE__ */ jsx2(MicIcon, {
                      "aria-hidden": "true",
                      className: "size-4 shrink-0"
                    })
                  })
                })
              }),
              /* @__PURE__ */ jsx2(AuiIf, {
                condition: (s) => s.composer.dictation != null,
                children: /* @__PURE__ */ jsx2(ComposerPrimitive.StopDictation, {
                  asChild: true,
                  children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
                    tooltip: "Stop Dictation",
                    side: "bottom",
                    type: "button",
                    variant: "ghost",
                    "aria-label": "Stop Voice Input",
                    children: /* @__PURE__ */ jsx2(SquareIcon, {
                      "aria-hidden": "true",
                      className: "size-3.5 shrink-0 animate-pulse motion-reduce:animate-none"
                    })
                  })
                })
              })
            ]
          }),
          /* @__PURE__ */ jsx2(AuiIf, {
            condition: (s) => (!s.composer.canCancel || s.thread.voice !== undefined && s.composer.submission === undefined) && !shouldShowComposerResume(s),
            children: /* @__PURE__ */ jsx2(ComposerPrimitive.Send, {
              asChild: true,
              children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
                tooltip: "Send Message",
                side: "bottom",
                type: "button",
                variant: "default",
                "aria-label": "Send Message",
                children: /* @__PURE__ */ jsx2(ArrowUpIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              })
            })
          }),
          /* @__PURE__ */ jsx2(AuiIf, {
            condition: shouldShowComposerResume,
            children: /* @__PURE__ */ jsx2(ComposerPrimitive.Resume, {
              asChild: true,
              children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
                tooltip: "Resume Generating",
                side: "bottom",
                type: "button",
                variant: "default",
                "aria-label": "Resume Generating",
                children: /* @__PURE__ */ jsx2(PlayIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              })
            })
          }),
          /* @__PURE__ */ jsx2(AuiIf, {
            condition: (s) => s.composer.canCancel && (s.thread.voice === undefined || s.composer.submission !== undefined),
            children: /* @__PURE__ */ jsx2(ComposerPrimitive.Cancel, {
              asChild: true,
              children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
                type: "button",
                variant: "default",
                side: "top",
                tooltip: isSending ? "Cancel Sending" : "Stop Generating",
                children: /* @__PURE__ */ jsx2(SquareIcon, {
                  "aria-hidden": "true",
                  className: "size-3 shrink-0 fill-current"
                })
              })
            })
          })
        ]
      })
    ]
  });
};
var MessageError = () => {
  return /* @__PURE__ */ jsx2(MessagePrimitive.Error, {
    children: /* @__PURE__ */ jsx2(ErrorPrimitive.Root, {
      role: "alert",
      render: /* @__PURE__ */ jsx2("div", {
        className: "aui-message-error-root border-destructive bg-destructive/10 text-destructive mt-2 rounded-md border p-2 text-sm"
      }),
      children: /* @__PURE__ */ jsx2(ErrorPrimitive.Message, {
        render: /* @__PURE__ */ jsx2("span", {
          className: "aui-message-error-message line-clamp-2"
        })
      })
    })
  });
};
var AssistantWorkingDot = () => {
  const isToolRunning = useAuiState((s) => s.message.parts.some((part) => part.type === "tool-call" && part.status.type === "running"));
  if (isToolRunning)
    return null;
  return /* @__PURE__ */ jsx2("span", {
    "data-slot": "aui_assistant-message-indicator",
    className: "animate-pulse",
    "aria-label": "Assistant is working",
    children: /* @__PURE__ */ jsx2(StatusDot2, {
      tone: "muted"
    })
  });
};
var AssistantMessage = () => {
  const {
    ToolFallback: ToolFallbackComponent = ToolFallback2,
    ToolGroup,
    ReasoningGroup,
    TaskGroup: TaskGroupComponent,
    AssistantText
  } = useContext(ThreadComponentsContext);
  const groupBy = TaskGroupComponent ? taskAwareGroupBy : messageGroupBy;
  const ACTION_BAR_PT = "pt-1.5";
  const ACTION_BAR_HEIGHT = `min-h-7.5 ${ACTION_BAR_PT}`;
  return /* @__PURE__ */ jsxs(MessagePrimitive.Root, {
    "data-slot": "aui_assistant-message-root",
    "data-role": "assistant",
    render: /* @__PURE__ */ jsx2("div", {
      className: "fade-in slide-in-from-bottom-1 animate-in relative -mb-7.5 pb-7.5 duration-150 [contain-intrinsic-size:auto_200px] [content-visibility:auto]"
    }),
    children: [
      /* @__PURE__ */ jsxs("div", {
        "data-slot": "aui_assistant-message-content",
        className: "text-foreground px-2 leading-relaxed wrap-break-word",
        children: [
          /* @__PURE__ */ jsx2(MessagePrimitive.GroupedParts, {
            groupBy,
            children: ({ part, children }) => {
              switch (part.type) {
                case "group-chainOfThought":
                  return /* @__PURE__ */ jsx2("div", {
                    "data-slot": "aui_chain-of-thought",
                    className: ToolGroup && "my-3 first:mt-0 last:mb-1.5",
                    children
                  });
                case "group-task":
                  return TaskGroupComponent ? /* @__PURE__ */ jsx2(TaskGroupComponent, {
                    group: part
                  }) : null;
                case "group-tool":
                  if (ToolGroup) {
                    return /* @__PURE__ */ jsx2(ToolGroup, {
                      group: part,
                      children
                    });
                  }
                  return /* @__PURE__ */ jsxs(ToolGroupRoot2, {
                    variant: "ghost",
                    children: [
                      /* @__PURE__ */ jsx2(ToolGroupTrigger2, {
                        count: part.indices.length,
                        active: part.status.type === "running"
                      }),
                      /* @__PURE__ */ jsx2(ToolGroupContent2, {
                        children
                      })
                    ]
                  });
                case "group-reasoning": {
                  if (ReasoningGroup) {
                    return /* @__PURE__ */ jsx2(ReasoningGroup, {
                      group: part,
                      children
                    });
                  }
                  const running = part.status.type === "running";
                  return /* @__PURE__ */ jsxs(ReasoningRoot2, {
                    streaming: running,
                    children: [
                      /* @__PURE__ */ jsx2(ReasoningTrigger2, {
                        active: running,
                        duration: reasoningDuration(part.timing)
                      }),
                      /* @__PURE__ */ jsx2(ReasoningContent2, {
                        "aria-busy": running,
                        children: /* @__PURE__ */ jsx2(ReasoningText2, {
                          children
                        })
                      })
                    ]
                  });
                }
                case "text":
                  return AssistantText ? /* @__PURE__ */ jsx2(AssistantText, {
                    ...part
                  }) : /* @__PURE__ */ jsx2(MarkdownText2, {});
                case "reasoning":
                  return /* @__PURE__ */ jsx2(Reasoning2, {
                    ...part
                  });
                case "tool-call":
                  return part.toolUI ?? /* @__PURE__ */ jsx2(ToolFallbackComponent, {
                    ...part
                  });
                case "data":
                  return part.dataRendererUI;
                case "file":
                  return /* @__PURE__ */ jsx2("div", {
                    "data-slot": "aui_assistant-message-file",
                    className: "py-1",
                    children: /* @__PURE__ */ jsx2(MessageFile, {
                      ...part
                    })
                  });
                case "image":
                  return /* @__PURE__ */ jsx2("div", {
                    "data-slot": "aui_assistant-message-image",
                    className: "py-1",
                    children: /* @__PURE__ */ jsx2(Image2, {
                      ...part
                    })
                  });
                case "indicator":
                  return /* @__PURE__ */ jsx2(AssistantWorkingDot, {});
                default:
                  return null;
              }
            }
          }),
          /* @__PURE__ */ jsx2(MessageError, {})
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        "data-slot": "aui_assistant-message-footer",
        className: cn2("ms-2 flex items-center", ACTION_BAR_HEIGHT),
        children: [
          /* @__PURE__ */ jsx2(BranchPicker, {}),
          /* @__PURE__ */ jsx2(AssistantActionBar, {})
        ]
      })
    ]
  });
};
var AssistantActionBar = () => {
  const { container: portalContainer, isReady: isPortalReady } = useResolvedPortalContainer();
  const density = useDensity();
  const actions = useRef(null);
  return /* @__PURE__ */ jsx2(ActionBarPrimitive.Root, {
    ref: actions,
    hideWhenRunning: true,
    autohide: "not-last",
    render: /* @__PURE__ */ jsx2("div", {
      className: "aui-assistant-action-bar-root text-muted-foreground animate-in fade-in col-start-3 row-start-2 flex flex-wrap gap-control-gap duration-200"
    }),
    children: /* @__PURE__ */ jsxs(TooltipProvider2, {
      children: [
        /* @__PURE__ */ jsx2(ActionBarPrimitive.Copy, {
          asChild: true,
          children: /* @__PURE__ */ jsxs(AssistantReplyAction, {
            tooltip: "Copy",
            anchor: actions,
            children: [
              /* @__PURE__ */ jsx2(AuiIf, {
                condition: (s) => s.message.isCopied,
                children: /* @__PURE__ */ jsx2(CheckIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              }),
              /* @__PURE__ */ jsx2(AuiIf, {
                condition: (s) => !s.message.isCopied,
                children: /* @__PURE__ */ jsx2(CopyIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              })
            ]
          })
        }),
        /* @__PURE__ */ jsxs(AuiIf, {
          condition: (s) => s.thread.capabilities.feedback,
          children: [
            /* @__PURE__ */ jsx2(ActionBarPrimitive.FeedbackPositive, {
              asChild: true,
              children: /* @__PURE__ */ jsx2(AssistantReplyAction, {
                tooltip: "Helpful",
                anchor: actions,
                children: /* @__PURE__ */ jsx2(ThumbsUpIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              })
            }),
            /* @__PURE__ */ jsx2(ActionBarPrimitive.FeedbackNegative, {
              asChild: true,
              children: /* @__PURE__ */ jsx2(AssistantReplyAction, {
                tooltip: "Not helpful",
                anchor: actions,
                children: /* @__PURE__ */ jsx2(ThumbsDownIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              })
            })
          ]
        }),
        /* @__PURE__ */ jsx2(ActionBarPrimitive.Reload, {
          asChild: true,
          children: /* @__PURE__ */ jsx2(AssistantReplyAction, {
            tooltip: "Refresh",
            anchor: actions,
            children: /* @__PURE__ */ jsx2(RefreshCwIcon, {
              "aria-hidden": "true",
              className: "size-4 shrink-0"
            })
          })
        }),
        /* @__PURE__ */ jsxs(ActionBarMorePrimitive.Root, {
          children: [
            /* @__PURE__ */ jsx2(ActionBarMorePrimitive.Trigger, {
              asChild: true,
              children: /* @__PURE__ */ jsx2(AssistantReplyAction, {
                tooltip: "More",
                anchor: actions,
                children: /* @__PURE__ */ jsx2(MoreHorizontalIcon, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0"
                })
              })
            }),
            isPortalReady && /* @__PURE__ */ jsx2(ActionBarMorePrimitive.Content, {
              "data-density": density,
              side: "bottom",
              align: "start",
              sideOffset: 6,
              asChild: true,
              portalProps: { container: portalContainer },
              children: /* @__PURE__ */ jsx2("div", {
                className: "aui-action-bar-more-content bg-popover text-popover-foreground data-[state=open]:fade-in-0  data-[state=open]:animate-in data-[state=closed]:fade-out-0  data-[state=closed]:animate-out data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[128px] overflow-hidden rounded-md border p-1.5",
                children: /* @__PURE__ */ jsx2(ActionBarPrimitive.ExportMarkdown, {
                  asChild: true,
                  children: /* @__PURE__ */ jsx2(ActionBarMorePrimitive.Item, {
                    asChild: true,
                    children: /* @__PURE__ */ jsx2(IconText2, {
                      render: /* @__PURE__ */ jsx2("div", {}),
                      inline: false,
                      line: "text",
                      gap: "md",
                      startEnhancer: /* @__PURE__ */ jsx2(DownloadIcon, {
                        "aria-hidden": "true",
                        className: "size-4"
                      }),
                      className: "aui-action-bar-more-item hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer rounded-md px-2.5 py-1.5 text-sm outline-none select-none",
                      children: "Export as Markdown"
                    })
                  })
                })
              })
            })
          ]
        })
      ]
    })
  });
};
function AssistantReplyAction({
  anchor,
  children,
  className,
  tooltip,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Tooltip2, {
    children: [
      /* @__PURE__ */ jsx2(TooltipTrigger2, {
        render: /* @__PURE__ */ jsx2(Button2, {
          variant: "secondary",
          size: "icon",
          "aria-label": tooltip,
          ...props,
          className: (state) => cn2("enabled:not-data-disabled:cursor-pointer aria-pressed:bg-accent", typeof className === "function" ? className(state) : className)
        }),
        children
      }),
      /* @__PURE__ */ jsx2(TooltipContent2, {
        anchor,
        hideArrow: true,
        side: "inline-end",
        className: "py-0.5 data-closed:animate-none",
        children: tooltip
      })
    ]
  });
}
var MessageFile = (part) => {
  const image = part.mimeType.toLowerCase().startsWith("image/") ? getFileHref(part.data, part.mimeType, part.sourceType) : null;
  if (!image)
    return /* @__PURE__ */ jsx2(File2, {
      ...part
    });
  return /* @__PURE__ */ jsx2(Image2, {
    type: "image",
    image,
    status: part.status,
    ...part.filename !== undefined && { filename: part.filename }
  });
};
var UserFilePart = (part) => /* @__PURE__ */ jsx2("div", {
  "data-slot": "aui_user-message-file",
  className: "py-1",
  children: /* @__PURE__ */ jsx2(MessageFile, {
    ...part
  })
});
var UserImagePart = (part) => /* @__PURE__ */ jsx2("div", {
  "data-slot": "aui_user-message-image",
  className: "py-1",
  children: /* @__PURE__ */ jsx2(Image2, {
    ...part
  })
});
var UserMessage = () => {
  const { UserText } = useContext(ThreadComponentsContext);
  return /* @__PURE__ */ jsxs(MessagePrimitive.Root, {
    "data-slot": "aui_user-message-root",
    "data-role": "user",
    render: /* @__PURE__ */ jsx2("div", {
      className: "not-first:-mt-2 not-first:pt-2 fade-in slide-in-from-bottom-1 animate-in grid auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] content-start gap-y-2 px-2 duration-150 [contain-intrinsic-size:auto_200px] [content-visibility:auto] [&:where(>*)]:col-start-2"
    }),
    children: [
      /* @__PURE__ */ jsx2(UserMessageAttachments2, {}),
      /* @__PURE__ */ jsxs("div", {
        className: "aui-user-message-content-wrapper relative col-start-2 min-w-0",
        children: [
          /* @__PURE__ */ jsx2(UserBubble, {
            maxWidth: "full",
            className: "aui-user-message-content peer has-[>[data-slot=bubble-content]:empty]:hidden",
            children: /* @__PURE__ */ jsx2(MessagePrimitive.Parts, {
              components: { Text: UserText, File: UserFilePart, Image: UserImagePart }
            })
          }),
          /* @__PURE__ */ jsx2("div", {
            className: "aui-user-action-bar-wrapper absolute start-0 top-1/2 -translate-x-full -translate-y-1/2 pe-2 peer-has-[>[data-slot=bubble-content]:empty]:hidden rtl:translate-x-full",
            children: /* @__PURE__ */ jsx2(UserActionBar, {})
          })
        ]
      }),
      /* @__PURE__ */ jsx2(BranchPicker, {
        "data-slot": "aui_user-branch-picker",
        className: "col-span-full col-start-1 -me-1 justify-end"
      })
    ]
  });
};
var UserActionBar = () => {
  return /* @__PURE__ */ jsx2(ActionBarPrimitive.Root, {
    hideWhenRunning: true,
    autohide: "not-last",
    render: /* @__PURE__ */ jsx2("div", {
      className: "aui-user-action-bar-root flex flex-col items-end"
    }),
    children: /* @__PURE__ */ jsx2(ActionBarPrimitive.Edit, {
      asChild: true,
      children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
        tooltip: "Edit",
        variant: "secondary",
        children: /* @__PURE__ */ jsx2(PencilIcon, {
          "aria-hidden": "true",
          className: "size-4 shrink-0"
        })
      })
    })
  });
};
var EditComposer = () => {
  return /* @__PURE__ */ jsx2(MessagePrimitive.Root, {
    "data-slot": "aui_edit-composer-wrapper",
    render: /* @__PURE__ */ jsx2("div", {
      className: "flex flex-col px-2 [contain-intrinsic-size:auto_200px] [content-visibility:auto]"
    }),
    children: /* @__PURE__ */ jsxs(ComposerPrimitive.Root, {
      render: /* @__PURE__ */ jsx2("form", {
        className: "aui-edit-composer-root border-frame-edge focus-within:border-foreground/25 bg-secondary ms-auto flex w-full max-w-[85%] cursor-text flex-col rounded-(--composer-radius) border transition-[border-color]"
      }),
      children: [
        /* @__PURE__ */ jsx2(ComposerPrimitive.Input, {
          "aria-label": "Edit message",
          autoFocus: true,
          render: /* @__PURE__ */ jsx2(AnalyticsTextarea, {
            component: "EditComposer",
            className: "aui-edit-composer-input text-foreground field-sizing-content max-h-48 min-h-14 w-full resize-none bg-transparent px-2 pt-2 pb-1 text-base outline-none"
          })
        }),
        /* @__PURE__ */ jsxs("div", {
          className: "aui-edit-composer-footer mx-2.5 mb-2.5 flex items-center gap-2 self-end",
          children: [
            /* @__PURE__ */ jsx2(ComposerPrimitive.Cancel, {
              asChild: true,
              children: /* @__PURE__ */ jsxs(Button2, {
                variant: "ghost",
                children: [
                  /* @__PURE__ */ jsx2(XIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  }),
                  "Cancel"
                ]
              })
            }),
            /* @__PURE__ */ jsx2(ComposerPrimitive.Send, {
              asChild: true,
              children: /* @__PURE__ */ jsxs(Button2, {
                children: [
                  /* @__PURE__ */ jsx2(CheckIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  }),
                  "Update"
                ]
              })
            })
          ]
        })
      ]
    })
  });
};
var BranchPicker = ({ className, ...rest }) => {
  return /* @__PURE__ */ jsxs(BranchPickerPrimitive.Root, {
    hideWhenSingleBranch: true,
    ...rest,
    render: /* @__PURE__ */ jsx2("div", {
      className: cn2("aui-branch-picker-root text-muted-foreground -ms-2 me-2 inline-flex items-center text-sm", className)
    }),
    children: [
      /* @__PURE__ */ jsx2(BranchPickerPrimitive.Previous, {
        asChild: true,
        children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
          tooltip: "Previous",
          children: /* @__PURE__ */ jsx2(ChevronLeftIcon, {
            "aria-hidden": "true",
            className: "size-4 shrink-0 rtl:rotate-180"
          })
        })
      }),
      /* @__PURE__ */ jsxs("bdi", {
        dir: "ltr",
        children: [
          /* @__PURE__ */ jsx2(BranchPickerPrimitive.Number, {}),
          " / ",
          /* @__PURE__ */ jsx2(BranchPickerPrimitive.Count, {})
        ]
      }),
      /* @__PURE__ */ jsx2(BranchPickerPrimitive.Next, {
        asChild: true,
        children: /* @__PURE__ */ jsx2(TooltipIconButton2, {
          tooltip: "Next",
          children: /* @__PURE__ */ jsx2(ChevronRightIcon, {
            "aria-hidden": "true",
            className: "size-4 shrink-0 rtl:rotate-180"
          })
        })
      })
    ]
  });
};

export { Thread2 };
