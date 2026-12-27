import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconText2
} from "./chunk-823emc7r.js";
import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  floating
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/native/ComposerTriggerPopover.tsx
import { memo, useRef } from "react";
import {
  ComposerPrimitive,
  defaultDirectiveFormatter
} from "@assistant-ui/react";
import { ArrowLeftIcon, ChevronRightIcon, SparklesIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function resolveIcon(iconKey, iconMap, fallback) {
  if (iconKey && iconMap?.[iconKey])
    return iconMap[iconKey];
  return fallback;
}
var Categories = ({ iconMap, fallbackIcon, emptyLabel }) => /* @__PURE__ */ jsx(ComposerPrimitive.TriggerPopoverCategories, {
  children: (categories) => /* @__PURE__ */ jsxs("div", {
    "data-slot": "composer-trigger-popover-categories",
    className: "flex flex-col py-1",
    children: [
      categories.map((cat) => {
        const CategoryGlyph = resolveIcon(cat.id, iconMap, fallbackIcon);
        return /* @__PURE__ */ jsxs(ComposerPrimitive.TriggerPopoverCategoryItem, {
          categoryId: cat.id,
          render: /* @__PURE__ */ jsx(AnalyticsButton, {
            component: "ComposerTriggerPopoverCategories",
            className: "hover:bg-accent focus:bg-accent data-[highlighted]:bg-accent flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm transition-colors outline-none"
          }),
          children: [
            /* @__PURE__ */ jsxs("span", {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx(CategoryGlyph, {
                  "aria-hidden": "true",
                  className: "size-4 shrink-0 text-muted-foreground"
                }),
                cat.label
              ]
            }),
            /* @__PURE__ */ jsx(ChevronRightIcon, {
              "aria-hidden": "true",
              className: "size-4 shrink-0 text-muted-foreground rtl:rotate-180"
            })
          ]
        }, cat.id);
      }),
      categories.length === 0 && /* @__PURE__ */ jsx("div", {
        className: "text-muted-foreground px-3 py-2 text-sm",
        children: emptyLabel
      })
    ]
  })
});
var Items = ({ iconMap, fallbackIcon, backLabel, emptyLabel, loadingLabel, isLoading }) => {
  return /* @__PURE__ */ jsx(ComposerPrimitive.TriggerPopoverItems, {
    children: (items) => /* @__PURE__ */ jsxs("div", {
      "data-slot": "composer-trigger-popover-items",
      className: "flex flex-col",
      children: [
        /* @__PURE__ */ jsxs(ComposerPrimitive.TriggerPopoverBack, {
          render: /* @__PURE__ */ jsx(AnalyticsButton, {
            component: "ComposerTriggerPopoverItems",
            className: "text-muted-foreground hover:bg-accent flex cursor-pointer items-center gap-1.5 border-b px-3 py-2 text-sm tracking-wide uppercase transition-colors"
          }),
          children: [
            /* @__PURE__ */ jsx(ArrowLeftIcon, {
              "aria-hidden": "true",
              className: "size-3.5 shrink-0 rtl:rotate-180"
            }),
            backLabel
          ]
        }),
        /* @__PURE__ */ jsxs("div", {
          className: "py-1",
          children: [
            items.map((item, index) => {
              const iconKey = typeof item.metadata?.icon === "string" ? item.metadata.icon : undefined;
              const Icon = resolveIcon(iconKey, iconMap, fallbackIcon);
              return /* @__PURE__ */ jsxs(ComposerPrimitive.TriggerPopoverItem, {
                item,
                index,
                render: /* @__PURE__ */ jsx(AnalyticsButton, {
                  component: "ComposerTriggerPopoverItems",
                  className: "hover:bg-accent focus:bg-accent data-[highlighted]:bg-accent flex w-full cursor-pointer flex-col items-start gap-0.5 px-3 py-2 text-start transition-colors outline-none"
                }),
                children: [
                  /* @__PURE__ */ jsx(IconText2, {
                    line: "text",
                    gap: "md",
                    startEnhancer: /* @__PURE__ */ jsx(Icon, {
                      className: "text-primary size-3.5"
                    }),
                    className: "text-sm font-medium",
                    children: item.label
                  }),
                  item.description && /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground ms-5.5 text-sm leading-tight",
                    children: item.description
                  })
                ]
              }, item.id);
            }),
            items.length === 0 && /* @__PURE__ */ jsx("div", {
              className: "text-muted-foreground px-3 py-2 text-sm",
              children: isLoading ? loadingLabel : emptyLabel
            })
          ]
        })
      ]
    })
  });
};
var ComposerTriggerPopoverImpl = ({
  iconMap,
  fallbackIcon = SparklesIcon,
  backLabel = "Back",
  emptyCategoriesLabel = "No items available",
  emptyItemsLabel = "No matching items",
  loadingLabel = "Loading…",
  isLoading = false,
  className,
  directive,
  action,
  ...props
}) => {
  const warnedRef = useRef(false);
  if (process.env.NODE_ENV !== "production" && !warnedRef.current && Boolean(directive) === Boolean(action)) {
    warnedRef.current = true;
    console.warn("[assistant-ui] ComposerTriggerPopover requires exactly one of `directive` or `action` props.");
  }
  return /* @__PURE__ */ jsxs(ComposerPrimitive.TriggerPopover, {
    "data-slot": "composer-trigger-popover",
    isLoading,
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      className: cn2(floating, "aui-composer-trigger-popover absolute start-0 bottom-full z-50 mb-2 w-64 overflow-hidden rounded-md", className)
    }),
    children: [
      directive ? /* @__PURE__ */ jsx(ComposerPrimitive.TriggerPopover.Directive, {
        formatter: directive.formatter ?? defaultDirectiveFormatter,
        onInserted: directive.onInserted
      }) : action ? /* @__PURE__ */ jsx(ComposerPrimitive.TriggerPopover.Action, {
        formatter: action.formatter ?? defaultDirectiveFormatter,
        onExecute: action.onExecute,
        removeOnExecute: action.removeOnExecute
      }) : null,
      /* @__PURE__ */ jsx(Categories, {
        iconMap,
        fallbackIcon,
        emptyLabel: emptyCategoriesLabel
      }),
      /* @__PURE__ */ jsx(Items, {
        iconMap,
        fallbackIcon,
        backLabel,
        emptyLabel: emptyItemsLabel,
        loadingLabel,
        isLoading
      })
    ]
  });
};
ComposerTriggerPopoverImpl.displayName = "ComposerTriggerPopover";
var ComposerTriggerPopover2 = memo(ComposerTriggerPopoverImpl);

export { ComposerTriggerPopover2 };
