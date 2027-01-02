import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorRoot2
} from "./chunk-v87tkj8q.js";
import {
  ModelSelectorValue2
} from "./chunk-j91nmzkp.js";
import {
  ModelSelectorTrigger2
} from "./chunk-ewrsd5s6.js";
import {
  ModelSelectorFocusAnchor2
} from "./chunk-c3124ev7.js";
import {
  ModelSelectorSearch2
} from "./chunk-h1n6pc8s.js";
import {
  ModelSelectorEmpty2
} from "./chunk-jcfj96nh.js";
import {
  ModelSelectorItem2
} from "./chunk-qzk8aq1s.js";
import {
  ModelSelectorList2
} from "./chunk-dea712hr.js";
import {
  ModelSelectorEffort2
} from "./chunk-ec485wv5.js";
import {
  ModelSelectorContent2
} from "./chunk-htwejbe0.js";
import {
  ModelSelectorGroup2
} from "./chunk-8sbbt3bz.js";
import {
  ModelSelectorSeparator2
} from "./chunk-4bqceqk3.js";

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
