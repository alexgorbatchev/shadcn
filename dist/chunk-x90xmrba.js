// src/hooks/usePortalContainer.ts
import { useContext } from "react";

// src/portal/PortalContext.ts
import { createContext } from "react";
var PortalContext = createContext(undefined);

// src/hooks/usePortalContainer.ts
function usePortalContainer2(container) {
  const inheritedContainer = useContext(PortalContext);
  return container === undefined ? inheritedContainer : container;
}

// src/components/PortalProvider.tsx
import { jsx } from "react/jsx-runtime";
function PortalProvider2({ container, children }) {
  return /* @__PURE__ */ jsx(PortalContext.Provider, {
    value: container,
    children
  });
}

// src/hooks/usePortalNode.ts
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { useRef } from "react";
function usePortalNode(ref) {
  const node = useRef(null);
  return { node, ref: useMergedRefs(ref, node) };
}

export { usePortalContainer2, usePortalNode, PortalProvider2 };
