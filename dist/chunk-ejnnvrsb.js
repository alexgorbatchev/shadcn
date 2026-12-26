// src/components/assistant-ui/elements/TaskName.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function TaskName({ label, meta }) {
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "TaskName",
    className: "flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5",
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 grow text-pretty font-medium wrap-anywhere",
        children: label
      }),
      meta !== undefined && /* @__PURE__ */ jsx("span", {
        className: "min-w-0 text-sm wrap-anywhere text-muted-foreground",
        children: meta
      })
    ]
  });
}

export { TaskName };
