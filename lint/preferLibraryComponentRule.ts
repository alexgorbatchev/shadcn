import type { Context, ESTree, Rule } from "@oxlint/plugins";
import { attributeValue, findDefinition, readAttribute } from "./componentJsx.ts";

const PRIMITIVES: ReadonlyMap<string, string> = new Map([
  ["accordion", "Accordion"],
  ["alert-dialog", "AlertDialog"],
  ["avatar", "Avatar"],
  ["button", "Button"],
  ["checkbox", "Checkbox"],
  ["collapsible", "Collapsible"],
  ["combobox", "Combobox"],
  ["context-menu", "ContextMenu"],
  ["dialog", "Dialog"],
  ["drawer", "Drawer"],
  ["dropdown-menu", "DropdownMenu"],
  ["input", "Input"],
  ["menu", "DropdownMenu"],
  ["menubar", "Menubar"],
  ["navigation-menu", "NavigationMenu"],
  ["number-field", "NumberField"],
  ["popover", "Popover"],
  ["progress", "Progress"],
  ["radio-group", "RadioGroup"],
  ["scroll-area", "ScrollArea"],
  ["select", "Select"],
  ["separator", "Separator"],
  ["slider", "Slider"],
  ["switch", "Switch"],
  ["tabs", "Tabs"],
  ["toggle", "Toggle"],
  ["toggle-group", "ToggleGroup"],
  ["tooltip", "Tooltip"],
]);

const PRIMITIVE_COMPONENTS = new Set(PRIMITIVES.values());
const TEXT_INPUT_TYPES = new Set(["text", "email", "password", "search", "tel", "url"]);

function directReplacement(element: ESTree.JSXOpeningElement): string | undefined {
  if (element.name.type !== "JSXIdentifier") return;
  switch (element.name.name) {
    case "button":
      return "Button";
    case "textarea":
      return "Textarea";
    case "select":
      // The native list box has different form and keyboard behavior.
      if (
        element.attributes.some(
          (attribute) =>
            attribute.type === "JSXSpreadAttribute" ||
            (attribute.name.type === "JSXIdentifier" && ["multiple", "size"].includes(attribute.name.name)),
        )
      )
        return;
      return "Select";
    case "input": {
      const type = attributeValue(readAttribute(element, "type"));
      if (type === undefined && element.attributes.every((attribute) => attribute.type !== "JSXSpreadAttribute"))
        return "Input";
      if (type?.type !== "Literal" || typeof type.value !== "string") return;
      const inputType = type.value.toLowerCase();
      if (inputType === "checkbox") return "Checkbox";
      if (TEXT_INPUT_TYPES.has(inputType)) return "Input";
    }
  }
}

/** These library slots supply the presentation of the rendered button. */
function isLibraryRenderTarget(context: Context, element: ESTree.JSXOpeningElement): boolean {
  let isNavigationRender = false;
  for (let node = element.parent.parent; node; node = node.parent) {
    if (node.type === "JSXElement" || node.type === "JSXFragment") return false;
    if (node.type === "Property" && !node.computed && node.key.type === "Identifier" && node.key.name === "render")
      isNavigationRender = true;
    if (node.type !== "JSXAttribute" || node.parent?.type !== "JSXOpeningElement") continue;
    const owner = node.parent.name;
    if (owner.type !== "JSXIdentifier" || node.name.type !== "JSXIdentifier") return false;
    const definition = findDefinition(context, node, owner.name);
    const specifier = definition?.node;
    if (
      specifier?.type !== "ImportSpecifier" ||
      specifier.parent?.type !== "ImportDeclaration" ||
      specifier.parent.source.value !== "@alexgorbatchev/shadcn"
    )
      return false;
    if (specifier.imported.type !== "Identifier") return false;
    return (
      (["Item", "ItemLink"].includes(specifier.imported.name) && node.name.name === "render") ||
      (specifier.imported.name === "AppShell" && node.name.name === "navigation" && isNavigationRender)
    );
  }
  return false;
}

function primitiveReplacement(source: string): string | undefined {
  const subpath = /^(?:@base-ui\/react\/|@base-ui-components\/react\/|@radix-ui\/react-)([^/]+)$/.exec(source)?.[1];
  return subpath ? PRIMITIVES.get(subpath) : undefined;
}

function barrelReplacement(source: string, imported: string): string | undefined {
  if (imported === "Menu" && source !== "radix-ui") return "DropdownMenu";
  if (PRIMITIVE_COMPONENTS.has(imported)) return imported;
}

export const preferLibraryComponentRule: Rule = {
  meta: {
    type: "suggestion",
    docs: { description: "Use the library component for native controls and headless primitives it already provides." },
    schema: [],
    messages: {
      native: "Use shadcn {{replacement}} for this <{{tag}}> control.",
      primitive: "Use shadcn {{replacement}} instead of importing the underlying headless primitive.",
    },
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.importKind === "type") return;
        const source = node.source.value;
        const fromSubpath = primitiveReplacement(source);
        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportSpecifier" && specifier.importKind === "type") continue;
          const imported =
            specifier.type === "ImportSpecifier" && specifier.imported.type === "Identifier"
              ? specifier.imported.name
              : undefined;
          const fromBarrel =
            imported && ["@base-ui/react", "@base-ui-components/react", "radix-ui"].includes(source)
              ? barrelReplacement(source, imported)
              : undefined;
          const replacement = fromSubpath ?? fromBarrel;
          if (replacement) context.report({ node: specifier, messageId: "primitive", data: { replacement } });
        }
      },
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier") return;
        const replacement = directReplacement(node);
        if (!replacement || (replacement === "Button" && isLibraryRenderTarget(context, node))) return;
        context.report({ node: node.name, messageId: "native", data: { replacement, tag: node.name.name } });
      },
    };
  },
};
