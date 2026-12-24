import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-gv6eb8g9.js";
import {
  Badge2
} from "./chunk-ytcgx7r8.js";
import {
  paper,
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/PromptLibrary.tsx
import { useId } from "react";
import { BookmarkIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function PromptLibrary2({
  prompts,
  query,
  selectedId,
  onQueryChange,
  onSelect,
  onInsert,
  className,
  ...props
}) {
  const listId = useId();
  const optionId = (id) => `${listId}-${id}`;
  const matches = prompts.filter((prompt) => prompt.name.toLowerCase().includes(query.toLowerCase()));
  const selected = matches.find((prompt) => prompt.id === selectedId);
  const move = (delta) => {
    if (matches.length === 0)
      return;
    const at = matches.findIndex((prompt) => prompt.id === selectedId);
    const from = at === -1 ? delta > 0 ? -1 : 0 : at;
    const next = matches[(from + delta + matches.length) % matches.length];
    if (next && onSelect)
      onSelect(next.id);
  };
  const onKeyDown = (event) => {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
      return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Enter" && selected && onInsert) {
      event.preventDefault();
      onInsert(selected.id);
    }
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "PromptLibrary",
    "data-slot": "prompt-library",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-2 rounded-md p-3"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs(InputGroup2, {
        children: [
          /* @__PURE__ */ jsx(InputGroupAddon2, {
            children: /* @__PURE__ */ jsx(BookmarkIcon, {
              "aria-hidden": "true"
            })
          }),
          /* @__PURE__ */ jsx(InputGroupInput2, {
            value: query,
            readOnly: !onQueryChange,
            onChange: (event) => onQueryChange?.(event.target.value),
            onKeyDown,
            placeholder: "Search prompts",
            "aria-label": "Search saved prompts",
            role: "combobox",
            "aria-expanded": matches.length > 0,
            "aria-controls": listId,
            "aria-autocomplete": "list",
            "aria-activedescendant": selected ? optionId(selected.id) : undefined
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        id: listId,
        role: "listbox",
        "aria-label": "Saved prompts",
        className: "flex flex-col gap-1",
        children: matches.map((prompt) => {
          const isSelected = prompt.id === selectedId;
          const content = /* @__PURE__ */ jsxs("span", {
            className: "flex w-full min-w-0 items-center gap-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 flex-1 truncate text-base",
                children: prompt.name
              }),
              prompt.variables.length > 0 && /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "shrink-0 font-normal text-muted-foreground"),
                children: `${prompt.variables.length} ${prompt.variables.length === 1 ? "var" : "vars"}`
              })
            ]
          });
          return onSelect || onInsert ? /* @__PURE__ */ jsx(Button2, {
            id: optionId(prompt.id),
            type: "button",
            role: "option",
            tabIndex: onSelect ? -1 : 0,
            "aria-selected": isSelected,
            className: isSelected ? "bg-secondary" : undefined,
            onMouseDown: onSelect ? (event) => event.preventDefault() : undefined,
            onClick: (event) => {
              if (onSelect)
                onSelect(prompt.id);
              else if (event.detail <= 1)
                onInsert?.(prompt.id);
            },
            onDoubleClick: onSelect && onInsert ? () => onInsert(prompt.id) : undefined,
            variant: "ghost",
            align: "start",
            size: "content",
            fullWidth: true,
            children: content
          }, prompt.id) : /* @__PURE__ */ jsx("div", {
            id: optionId(prompt.id),
            role: "option",
            "aria-selected": isSelected,
            className: cn2("rounded-sm border border-transparent px-control-x py-2", isSelected && "bg-secondary"),
            children: content
          }, prompt.id);
        })
      }),
      matches.length === 0 && /* @__PURE__ */ jsxs("span", {
        className: "text-muted-foreground block px-2 py-3 text-center text-sm break-words",
        children: [
          "Nothing matches “",
          query,
          "”"
        ]
      }),
      selected && /* @__PURE__ */ jsxs("div", {
        className: cn2(field, "fade-in animate-in flex flex-col gap-2 rounded-md p-2.5 duration-200"),
        children: [
          /* @__PURE__ */ jsx("p", {
            className: "text-muted-foreground text-sm leading-relaxed break-words",
            children: selected.body
          }),
          selected.variables.length > 0 && /* @__PURE__ */ jsx("div", {
            className: "flex flex-wrap gap-1",
            children: selected.variables.map((variable) => /* @__PURE__ */ jsx(Badge2, {
              variant: "outline",
              wrap: true,
              children: `{${variable}}`
            }, variable))
          })
        ]
      })
    ]
  });
}

export { PromptLibrary2 };
