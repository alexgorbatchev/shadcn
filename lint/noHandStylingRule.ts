import type { ESTree, Rule, Scope } from "@oxlint/plugins";
import { type IClassToken, parseClassNames } from "./classNames.ts";

type AnyNode = ESTree.Node;

/** Utilities that start like a visual one and only arrange text or table cells. */
const LAYOUT_UTILITY =
  /^(?:text-(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)|border-(?:collapse|separate|spacing-.+))$/;
/** Utilities that decide how a part looks: colour, type, edges, depth, pointer and motion. */
const VISUAL_UTILITY = new RegExp(
  `^-?(?:${[
    // Colour and surface
    "(?:bg|from|via|to|accent|caret|fill|stroke|opacity|mix-blend|backdrop)-.*",
    "(?:blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|saturate|sepia)(?:-.+)?",
    // Type
    "(?:text|font|leading|tracking|decoration|underline-offset)-.+",
    "underline|overline|line-through|no-underline|uppercase|lowercase|capitalize|normal-case|italic|not-italic",
    "(?:tabular|proportional|lining|oldstyle|normal)-nums|slashed-zero|ordinal|(?:diagonal|stacked)-fractions",
    // Edges and depth
    "(?:border|divide|rounded|shadow|inset-shadow|ring|inset-ring|outline)(?:-.+)?",
    // Pointer and motion
    "(?:cursor|animate|duration|ease|delay)-.+|transition(?:-.+)?",
  ].join("|")})$`,
);
/** An arbitrary property, such as `[color:red]`. */
const VISUAL_PROPERTY =
  /^\[(?:color|background|border|box-shadow|outline|opacity|filter|font|letter-spacing|line-height|text-(?:decoration|transform|shadow)|cursor|fill|stroke|transition|animation)[\w-]*:/;
/** The same properties in a `style` object. */
const VISUAL_STYLE =
  /^(?:color|background|border|boxShadow|outline|opacity|filter|font|letterSpacing|lineHeight|text(?:Decoration|Transform|Shadow)|cursor|fill|stroke|transition|animation)(?:[A-Z]\w*)?$/;
/** `className`, and the props that reach a part inside a component, such as `contentClassName` and `classNames`. */
const CLASS_ATTRIBUTE = /^(?:className|\w*ClassNames?|classNames)$/;
/** Table settings that start like an edge. */
const LAYOUT_STYLE = /^border(?:Collapse|Spacing)$/;

function isVisual({ utility }: IClassToken): boolean {
  if (utility.startsWith("[")) return VISUAL_PROPERTY.test(utility);
  return VISUAL_UTILITY.test(utility) && !LAYOUT_UTILITY.test(utility);
}

function getKey(property: ESTree.ObjectProperty | ESTree.ObjectMethodProperty): string | undefined {
  if (property.key.type === "Literal") return String(property.key.value);
  return !property.computed && property.key.type === "Identifier" ? property.key.name : undefined;
}

function getProperties(node: ESTree.ObjectExpression): (ESTree.ObjectProperty | ESTree.ObjectMethodProperty)[] {
  return node.properties.filter((property) => property.type === "Property");
}

/** The name of an element as written, such as `div` or `Menu.Item`. */
function getName(name: ESTree.JSXElementName): string {
  if (name.type === "JSXMemberExpression") return `${getName(name.object)}.${name.property.name}`;
  if (name.type === "JSXNamespacedName") return `${name.namespace.name}:${name.name.name}`;
  return name.type === "JSXIdentifier" ? name.name : "this";
}

/** Whether an element is, or is part of, a drawing: its colours and strokes are the picture itself. */
function isDrawing(node: AnyNode): boolean {
  for (let current: AnyNode | null = node; current; current = current.parent) {
    if (current.type === "JSXElement" && getName(current.openingElement.name) === "svg") return true;
  }
  return false;
}

type ReadClasses = (node: AnyNode | null | undefined) => IClassToken[];

function isVariantCall(node: ESTree.CallExpression): boolean {
  return node.callee.type === "Identifier" && node.callee.name === "cva";
}

/** The classes of `cva(base, { variants, compoundVariants })`, without the names of the variants. */
function readVariants(call: ESTree.CallExpression, read: ReadClasses): IClassToken[] {
  const [base, config] = call.arguments;
  if (config?.type !== "ObjectExpression") return read(base);
  const isClass = (name: string | undefined): boolean => name === "class" || name === "className";
  return [
    ...read(base),
    ...getProperties(config).flatMap(({ key, value }) => {
      const name = key.type === "Identifier" ? key.name : undefined;
      if (name === "variants" && value.type === "ObjectExpression")
        return getProperties(value).flatMap((variant) => read(variant.value));
      if (name !== "compoundVariants" || value.type !== "ArrayExpression") return [];
      return value.elements.flatMap((entry) =>
        entry?.type === "ObjectExpression"
          ? getProperties(entry).flatMap((property) => (isClass(getKey(property)) ? read(property.value) : []))
          : [],
      );
    }),
  ];
}

function readCalled(callee: AnyNode | undefined, read: ReadClasses): IClassToken[] {
  return callee?.type === "CallExpression" && isVariantCall(callee) ? readVariants(callee, read) : [];
}

export const noHandStylingRule: Rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Leave the look of every part to the library's components; an application only lays them out.",
    },
    schema: [],
    messages: {
      element:
        "`{{style}}` styles a plain <{{name}}> by hand. Use the library component closest to this part, such as Text, Heading, Badge, Item, Card or PageBar; if none fits, add one to the library. Classes that only place or size an element are fine.",
      component:
        "`{{style}}` changes the look of <{{name}}>. Use one of its variants or props; if none fits, add a variant to the library. Classes that only place or size a component are fine.",
    },
  },
  create(context) {
    /** The value a constant of this file holds. An imported or reassigned name is unknown. */
    function resolve(node: ESTree.Node & { name: string }): AnyNode | undefined {
      let scope: Scope | null = context.sourceCode.getScope(node);
      while (scope && !scope.set.has(node.name)) scope = scope.upper;
      const definition = scope?.set.get(node.name)?.defs[0]?.node;
      return definition?.type === "VariableDeclarator" && definition.id.type === "Identifier"
        ? (definition.init ?? undefined)
        : undefined;
    }

    /** Every class a value can produce, following the constants of this file. `seen` stops a value that names itself. */
    function readClasses(node: AnyNode | null | undefined, seen: ReadonlySet<AnyNode> = new Set()): IClassToken[] {
      if (!node || seen.has(node)) return [];
      const next = new Set([...seen, node]);
      const read: ReadClasses = (child) => readClasses(child, next);
      switch (node.type) {
        case "Literal":
          return typeof node.value === "string" ? parseClassNames(node.value) : [];
        case "TemplateLiteral":
          return [
            ...node.quasis.flatMap((quasi) => parseClassNames(quasi.value.cooked ?? quasi.value.raw)),
            ...node.expressions.flatMap(read),
          ];
        case "JSXExpressionContainer":
        case "TSAsExpression":
        case "TSSatisfiesExpression":
        case "TSNonNullExpression":
          return read(node.expression);
        case "LogicalExpression":
          return [...(node.operator === "&&" ? [] : read(node.left)), ...read(node.right)];
        case "BinaryExpression":
          return node.operator === "+" ? [...read(node.left), ...read(node.right)] : [];
        case "ConditionalExpression":
          return [...read(node.consequent), ...read(node.alternate)];
        case "ArrayExpression":
          return node.elements.flatMap(read);
        // The entries of a map from a state or a variant to its classes.
        case "ObjectExpression":
          return getProperties(node).flatMap((property) => read(property.value));
        case "Identifier":
          return read(resolve(node));
        case "MemberExpression": {
          const held = node.object.type === "Identifier" ? resolve(node.object) : undefined;
          const map =
            held?.type === "TSAsExpression" || held?.type === "TSSatisfiesExpression" ? held.expression : held;
          if (map?.type !== "ObjectExpression") return read(map);
          const { property } = node;
          const key = !node.computed && property.type === "Identifier" ? property.name : undefined;
          return getProperties(map)
            .filter((entry) => key === undefined || getKey(entry) === key)
            .flatMap((entry) => read(entry.value));
        }
        case "CallExpression":
          if (isVariantCall(node)) return readVariants(node, read);
          return [
            // `cn({ "bg-card": isOpen })` names the classes in its keys.
            ...node.arguments.flatMap((argument) =>
              argument.type === "ObjectExpression"
                ? getProperties(argument).flatMap((property) => parseClassNames(getKey(property) ?? ""))
                : read(argument),
            ),
            // `tag({ size })`, where `const tag = cva(…)` is in this file.
            ...(node.callee.type === "Identifier" ? readCalled(resolve(node.callee), read) : []),
          ];
        default:
          return [];
      }
    }

    /** The first visual property of a `style` value, following conditions and the constants of this file. */
    function findStyle(node: AnyNode | null | undefined): string | undefined {
      switch (node?.type) {
        case "JSXExpressionContainer":
        case "TSAsExpression":
        case "TSSatisfiesExpression":
          return findStyle(node.expression);
        case "LogicalExpression":
          return findStyle(node.right);
        case "ConditionalExpression":
          return findStyle(node.consequent) ?? findStyle(node.alternate);
        case "Identifier": {
          const held = resolve(node);
          return held?.type === "Identifier" ? undefined : findStyle(held);
        }
        case "ObjectExpression":
          return getProperties(node)
            .map(getKey)
            .find((key) => key !== undefined && VISUAL_STYLE.test(key) && !LAYOUT_STYLE.test(key));
        default:
          return undefined;
      }
    }

    return {
      JSXOpeningElement(node) {
        for (const attribute of node.attributes) {
          if (attribute.type !== "JSXAttribute") continue;
          const attributeName = String(attribute.name.name);
          const token = CLASS_ATTRIBUTE.test(attributeName) ? readClasses(attribute.value).find(isVisual) : undefined;
          const style = token?.utility ?? (attributeName === "style" ? findStyle(attribute.value) : undefined);
          if (style === undefined || isDrawing(node.parent)) continue;
          const name = getName(node.name);
          context.report({
            node: attribute,
            messageId: /^[a-z]/.test(name) && !name.includes(".") ? "element" : "component",
            data: { style, name },
          });
          return;
        }
      },
    };
  },
};
