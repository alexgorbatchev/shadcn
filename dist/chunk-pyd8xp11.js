import {
  GeoMap2
} from "./chunk-6007kbha.js";
import {
  MermaidDiagram3
} from "./chunk-kcqbwbj2.js";

// src/components/assistant-ui/elements/GenerativeUi.tsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { defaultGenerativeUILibrary, renderGenerativeUI } from "@assistant-ui/generative-ui/react";
import { jsx, jsxs } from "react/jsx-runtime";
var markdownBase = defaultGenerativeUILibrary.Markdown;
var pinsOf = (places) => (Array.isArray(places) ? places : []).flatMap((place, index) => {
  if (place === null || typeof place !== "object")
    return [];
  if (!("label" in place) || !("lat" in place) || !("lng" in place))
    return [];
  const { label, lat, lng } = place;
  const detail = "detail" in place ? place.detail : undefined;
  return typeof label === "string" && typeof lat === "number" && typeof lng === "number" ? [
    {
      id: String(index),
      label,
      lat,
      lng,
      description: typeof detail === "string" ? detail : undefined
    }
  ] : [];
});
var styledGenerativeUILibrary2 = {
  ...defaultGenerativeUILibrary,
  Markdown: {
    properties: markdownBase.properties,
    streamProperties: markdownBase.streamProperties,
    description: "A markdown string, rendered with GitHub-flavored markdown.",
    render: ({ value, children }) => /* @__PURE__ */ jsxs("div", {
      "data-aui": "markdown",
      children: [
        /* @__PURE__ */ jsx(ReactMarkdown, {
          remarkPlugins: [remarkGfm],
          children: value ?? ""
        }),
        children
      ]
    })
  },
  Diagram: {
    ...defaultGenerativeUILibrary.Diagram,
    render: ({ code, title, $status }) => /* @__PURE__ */ jsxs("figure", {
      "data-aui": "diagram",
      children: [
        /* @__PURE__ */ jsx(MermaidDiagram3, {
          code: typeof code === "string" ? code : "",
          streaming: $status === "streaming"
        }),
        typeof title === "string" || typeof title === "number" ? /* @__PURE__ */ jsx("figcaption", {
          "data-aui": "diagram-title",
          children: title
        }) : null
      ]
    })
  },
  Map: {
    ...defaultGenerativeUILibrary.Map,
    render: ({ places, route }) => {
      const pins = pinsOf(places);
      return /* @__PURE__ */ jsx(GeoMap2, {
        "data-aui": "map",
        variant: "embedded",
        places: pins,
        routes: route && pins.length > 1 ? [
          {
            id: "route",
            points: pins.map(({ lat, lng }) => [lat, lng])
          }
        ] : undefined
      });
    }
  }
};
function GenerativeUi2({ node, context }) {
  return renderGenerativeUI(node, styledGenerativeUILibrary2, context);
}

export { styledGenerativeUILibrary2, GenerativeUi2 };
