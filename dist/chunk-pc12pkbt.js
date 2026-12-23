import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorRoot2
} from "./chunk-k2t9ey7z.js";
import {
  ModelSelectorValue2
} from "./chunk-0qkdp68h.js";
import {
  ModelSelectorTrigger2
} from "./chunk-cx2wghjk.js";
import {
  ModelSelectorFocusAnchor2
} from "./chunk-fdje14pc.js";
import {
  ModelSelectorSearch2
} from "./chunk-46xmw74c.js";
import {
  ModelSelectorEmpty2
} from "./chunk-nm6634r4.js";
import {
  ModelSelectorItem2
} from "./chunk-p1qfwfdg.js";
import {
  ModelSelectorList2
} from "./chunk-nay7vwrb.js";
import {
  ModelSelectorEffort2
} from "./chunk-3yjgqn2w.js";
import {
  ModelSelectorContent2
} from "./chunk-qs0waf9g.js";
import {
  ModelSelectorGroup2
} from "./chunk-xwzqt9b1.js";
import {
  ModelSelectorSeparator2
} from "./chunk-yghgmjgt.js";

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
var ModelSelector3 = Object.assign(memo(function ModelSelector({ searchable, variant, size, align, ...rootProps }) {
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
