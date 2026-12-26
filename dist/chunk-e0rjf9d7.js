import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorRoot2
} from "./chunk-qjw4jabm.js";
import {
  ModelSelectorValue2
} from "./chunk-rknkymw5.js";
import {
  ModelSelectorTrigger2
} from "./chunk-q708mttb.js";
import {
  ModelSelectorFocusAnchor2
} from "./chunk-y3evbptj.js";
import {
  ModelSelectorSearch2
} from "./chunk-h472kbw5.js";
import {
  ModelSelectorEmpty2
} from "./chunk-58e2p7qv.js";
import {
  ModelSelectorItem2
} from "./chunk-qba552j1.js";
import {
  ModelSelectorList2
} from "./chunk-2xp214w4.js";
import {
  ModelSelectorEffort2
} from "./chunk-14w5s36z.js";
import {
  ModelSelectorContent2
} from "./chunk-kp9wcvvb.js";
import {
  ModelSelectorGroup2
} from "./chunk-z09tq845.js";
import {
  ModelSelectorSeparator2
} from "./chunk-tbggnps1.js";

// src/components/assistant-ui/native/ModelSelector.tsx
import { memo, useEffect } from "react";
import { useAui } from "@assistant-ui/react";
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelectorModelContext() {
  const { value, effort } = useModelSelectorContext();
  const api = useAui();
  useEffect(() => {
    if (value === undefined)
      return;
    const config = {
      config: { modelName: value, ...effort !== undefined ? { reasoningEffort: effort } : undefined }
    };
    return api.modelContext.register({ getModelContext: () => config });
  }, [api, value, effort]);
  return null;
}
var ModelSelector3 = Object.assign(memo(function ModelSelector({
  searchable,
  variant,
  size,
  align,
  popupWidth,
  ...rootProps
}) {
  return /* @__PURE__ */ jsxs(ModelSelectorRoot2, {
    ...rootProps,
    children: [
      /* @__PURE__ */ jsx(ModelSelectorModelContext, {}),
      /* @__PURE__ */ jsx(ModelSelectorTrigger2, {
        variant,
        size
      }),
      /* @__PURE__ */ jsx(ModelSelectorContent2, {
        align,
        popupWidth,
        searchable: searchable ?? false
      })
    ]
  });
}), {
  Root: ModelSelectorRoot2,
  Trigger: ModelSelectorTrigger2,
  Value: ModelSelectorValue2,
  Content: ModelSelectorContent2,
  Search: ModelSelectorSearch2,
  FocusAnchor: ModelSelectorFocusAnchor2,
  List: ModelSelectorList2,
  Empty: ModelSelectorEmpty2,
  Group: ModelSelectorGroup2,
  Separator: ModelSelectorSeparator2,
  Item: ModelSelectorItem2,
  Effort: ModelSelectorEffort2
});

export { ModelSelector3 };
