import type { ESTree, Rule, Scope } from "@oxlint/plugins";
import { type IClassToken, parseClassNames, readClassTokens } from "./classNames.ts";

type AnyNode = ESTree.Node;

const ICON_PACKAGES = new Set(["lucide-react"]);
const ICON_NAME = /(?:^|[a-z0-9])Icon$/;
const ICON_COMPONENTS = new Set(["Spinner"]);
/** Elements that hold text of their own. */
const TEXT_ELEMENTS = new Set(
  "a abbr b bdi code dd div dt em h1 h2 h3 h4 h5 h6 i kbd label mark p pre q s small span strong sub sup time u var".split(
    " ",
  ),
);
const TEXT_COMPONENTS = new Set(["Heading", "HighlightedText", "Text", "Time", "RelativeTime"]);
/** Values and variables that hold an icon, such as `item.icon` or `linkIcon`. */
const ICON_VALUE = /^(?:icon|glyph)$|(?:Icon|Glyph)$/;
/** Small steps that only ever correct the height of an icon by eye. */
const NUDGE = /^-?(?:mt|mb|top|translate-y)-(?:px|0\.5|\[-?[\d.]+(?:px|em|rem)\])$/;
/** The components that own the alignment. An icon given to one of them is placed by it. */
const OWNERS = new Set(["IconSlot", "IconText"]);

const ROW = /^(?:inline-)?(?:flex|grid)$/;
const VERTICAL_OFFSET =
  /^-?(?:(?:mt|mb|my|top|bottom|inset-y|translate-y)-.+|self-.+|align-.+|h-lh|h-\[1(?:lh|cap)\])$/;
const ICON_SELECTOR = /svg|icon/i;
const NEGATED_SELECTOR = /:not\([^)]*\)/g;
const HIDDEN = /^(?:sr-only|hidden|invisible|absolute|fixed)$/;

/** Sizes from which a plain box around an icon is a picture tile, like an avatar, and not the icon of a line of text. */
const TILE_SIZE = 7;

/** A node an element can render, with the side it needs of every condition around it. */
interface IBranch {
  node: AnyNode;
  sides: ReadonlyMap<AnyNode, "consequent" | "alternate">;
}

function getName(element: ESTree.JSXElement): string | undefined {
  const { name } = element.openingElement;
  return name.type === "JSXIdentifier" ? name.name : undefined;
}

function getClassTokens(element: ESTree.JSXElement): IClassToken[] {
  for (const attribute of element.openingElement.attributes) {
    if (attribute.type === "JSXAttribute" && attribute.name.name === "className")
      return readClassTokens(attribute.value);
  }
  return [];
}

function hasUtility(tokens: readonly IClassToken[], pattern: RegExp): boolean {
  return tokens.some(({ variants, utility }) => variants.length === 0 && pattern.test(utility));
}

/** The nodes an element can render as direct children: both sides of a condition, without empty text. */
function getBranches(nodes: readonly AnyNode[], sides: IBranch["sides"] = new Map()): IBranch[] {
  return nodes.flatMap((node): IBranch[] => {
    switch (node.type) {
      case "JSXText":
        return node.value.trim() ? [{ node, sides }] : [];
      case "JSXExpressionContainer":
        return getBranches([node.expression], sides);
      case "JSXFragment":
        return getBranches(node.children, sides);
      case "LogicalExpression":
        return node.operator === "&&"
          ? getBranches([node.right], sides)
          : [
              ...getBranches([node.left], new Map([...sides, [node, "consequent"]])),
              ...getBranches([node.right], new Map([...sides, [node, "alternate"]])),
            ];
      case "ConditionalExpression":
        return [
          ...getBranches([node.consequent], new Map([...sides, [node, "consequent"]])),
          ...getBranches([node.alternate], new Map([...sides, [node, "alternate"]])),
        ];
      case "JSXEmptyExpression":
        return [];
      case "Literal":
        return typeof node.value === "string" || typeof node.value === "number" ? [{ node, sides }] : [];
      default:
        return [{ node, sides }];
    }
  });
}

/** Whether both nodes can be on the page at once: no condition needs opposite sides for them. */
function canMeet(first: IBranch, second: IBranch): boolean {
  return [...first.sides].every(([condition, side]) => (second.sides.get(condition) ?? side) === side);
}

function getChildren(element: ESTree.JSXElement): AnyNode[] {
  return getBranches(element.children).map(({ node }) => node);
}

function isHidden(node: AnyNode): boolean {
  return node.type === "JSXElement" && hasUtility(getClassTokens(node), HIDDEN);
}

/** A cell with a place of its own in a grid, which is not in line with the parts written before and after it. */
function isPlacedCell(node: AnyNode): boolean {
  return node.type === "JSXElement" && hasUtility(getClassTokens(node), /^(?:col|row)-start-/);
}

/** A column of stacked parts, where an icon stands above its text and not beside it. */
function isStack(tokens: readonly IClassToken[]): boolean {
  return (
    hasUtility(tokens, /^flex-col/) ||
    (hasUtility(tokens, /^(?:inline-)?grid$/) &&
      !tokens.some(({ utility }) => /^(?:grid-cols-|grid-flow-col|auto-cols-)/.test(utility)))
  );
}

/** A box with a fixed square size holds one picture; whatever else is in it lies over that picture. */
function isTile(tokens: readonly IClassToken[]): boolean {
  return tokens.some(({ variants, utility }) => {
    const size = /^size-\[?([\d.]+)(px)?/.exec(utility);
    return variants.length === 0 && size !== null && Number(size[1]) >= (size[2] ? TILE_SIZE * 4 : TILE_SIZE);
  });
}

/** An inline `<svg>`, unless it is a drawing with a meaning of its own, such as a chart. */
function isDrawnIcon(element: ESTree.JSXElement, name: string): boolean {
  return (
    name === "svg" &&
    !element.openingElement.attributes.some(
      (attribute) => attribute.type === "JSXAttribute" && attribute.name.name === "role",
    )
  );
}

function isIntrinsic(name: string | undefined): name is string {
  return name !== undefined && /^[a-z]/.test(name);
}

export const iconTextRule: Rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Leave the alignment of an icon with its text to IconText.",
    },
    schema: [
      {
        type: "object",
        // Components named like icons that draw a picture, such as a logo or an avatar.
        properties: { media: { type: "array", items: { type: "string" } } },
        additionalProperties: false,
      },
    ],
    defaultOptions: [{ media: [] }],
    messages: {
      manualRow:
        'This row aligns an icon with text by hand. Use <IconText startEnhancer={icon}>, or put the icon in <IconSlot> when the row has more columns. IconText keeps the icon on the text\'s first line when it wraps; add line="text" to keep the height of the row, and pass align="center" to centre it on the whole text on purpose.',
      centredSlot:
        "This row centres its columns, so the icon in IconSlot leaves the first line when the text wraps. Use items-start or items-baseline.",
      iconOffset:
        "`{{utility}}` moves an icon away from the line its component puts it on. Remove it and pass the icon to IconText, to the component's own icon slot, or to IconSlot.",
    },
  },
  create(context) {
    const icons = new Set<string>();
    const [{ media = [] } = {}] = context.options as [{ media?: string[] }?];

    function isIcon(node: AnyNode): node is ESTree.JSXElement {
      if (node.type !== "JSXElement") return false;
      const name = getName(node);
      return (
        name !== undefined &&
        !media.includes(name) &&
        (isDrawnIcon(node, name) ||
          icons.has(name) ||
          ICON_COMPONENTS.has(name) ||
          (!OWNERS.has(name) && ICON_NAME.test(name)))
      );
    }

    /** What a name in this file stands for, when it holds elements: `const input = <Input />`. */
    function getHeldElements(node: AnyNode & { name: string }): AnyNode[] {
      let scope: Scope | null = context.sourceCode.getScope(node);
      while (scope && !scope.set.has(node.name)) scope = scope.upper;
      const definition = scope?.set.get(node.name)?.defs[0]?.node;
      if (definition?.type !== "VariableDeclarator" || !definition.init) return [];
      return getBranches([definition.init])
        .map((branch) => branch.node)
        .filter((held) => held.type === "JSXElement");
    }

    /** An icon, a value named like one, or a plain element that wraps nothing but icons. */
    function isIconOnly(node: AnyNode): boolean {
      if (node.type === "Identifier") {
        const held = getHeldElements(node);
        return held.length > 0 ? held.every(isIconOnly) : ICON_VALUE.test(node.name);
      }
      if (node.type === "MemberExpression")
        return node.property.type === "Identifier" && ICON_VALUE.test(node.property.name);
      if (node.type !== "JSXElement") return false;
      if (isIcon(node)) return true;
      if (!["span", "div", "i"].includes(getName(node) ?? "")) return false;
      if (isTile(getClassTokens(node))) return false;
      const children = getChildren(node);
      return children.length > 0 && children.every(isIconOnly);
    }

    function isText(node: AnyNode): boolean {
      switch (node.type) {
        case "JSXText":
        case "Literal":
        case "TemplateLiteral":
        case "BinaryExpression":
          return true;
        // A formatted value, such as `{capitalize(title)}`; a call that maps or renders returns elements.
        case "CallExpression":
          return !/(?:^|\.)(?:map|flatMap|render\w*)$/.test(context.sourceCode.getText(node.callee));
        case "MemberExpression":
          return !isIconOnly(node);
        case "Identifier":
          return !isIconOnly(node) && getHeldElements(node).length === 0;
        case "JSXElement": {
          const name = getName(node);
          if (name === undefined) return false;
          if (TEXT_COMPONENTS.has(name)) return true;
          return TEXT_ELEMENTS.has(name) && !hasUtility(getClassTokens(node), HIDDEN) && getChildren(node).some(isText);
        }
        default:
          return false;
      }
    }

    const reported = new Set<AnyNode>();

    function checkOffset(element: AnyNode, pattern = VERTICAL_OFFSET): void {
      if (element.type !== "JSXElement" || reported.has(element)) return;
      // A mark laid over a corner of an icon is not in a line of text.
      if (pattern === NUDGE && hasUtility(getClassTokens(element), /^absolute$/)) return;
      const nested = isIcon(element) ? [] : getChildren(element).filter(isIconOnly);
      const token = getClassTokens(element).find(
        ({ variants, utility }) => !variants.some((variant) => variant.startsWith("[")) && pattern.test(utility),
      );
      if (token) {
        reported.add(element);
        context.report({ node: element.openingElement, messageId: "iconOffset", data: { utility: token.utility } });
      } else nested.forEach((child) => checkOffset(child, pattern));
    }

    function checkSelectors(node: AnyNode, value: string): void {
      if (!ICON_SELECTOR.test(value)) return;
      const token = parseClassNames(value).find(
        ({ variants, utility }) =>
          variants.some(
            (variant) => /^(?:\*{1,2}|\[)/.test(variant) && ICON_SELECTOR.test(variant.replace(NEGATED_SELECTOR, "")),
          ) && VERTICAL_OFFSET.test(utility),
      );
      if (token) context.report({ node, messageId: "iconOffset", data: { utility: token.utility } });
    }

    return {
      ImportDeclaration(node) {
        if (!ICON_PACKAGES.has(node.source.value)) return;
        for (const specifier of node.specifiers) icons.add(specifier.local.name);
      },
      JSXElement(node) {
        if (isIconOnly(node)) checkOffset(node, NUDGE);
        const branches = getBranches(node.children);
        const texts = branches.filter((branch) => isText(branch.node));
        if (texts.length === 0) return;
        const tokens = getClassTokens(node);
        if (isStack(tokens)) return;
        // Only the parts right before and after an icon share its alignment; a control between them has its own.
        const isBesideText = (branch: IBranch): boolean => {
          if (isPlacedCell(branch.node)) return false;
          const others = branches.filter(
            (other) => other !== branch && canMeet(branch, other) && !isHidden(other.node),
          );
          const index = branches.indexOf(branch);
          const before = others.findLast((other) => branches.indexOf(other) < index);
          const after = others.find((other) => branches.indexOf(other) > index);
          return [before, after].some((other) => other !== undefined && isText(other.node));
        };
        const iconsBesideText = branches
          .filter(isBesideText)
          .map((branch) => branch.node)
          .filter(isIconOnly);
        const isRow =
          isIntrinsic(getName(node)) &&
          !hasUtility(tokens, /^size-/) &&
          tokens.some(({ utility }) => ROW.test(utility));
        if (isRow && iconsBesideText.length > 0) {
          context.report({ node: node.openingElement, messageId: "manualRow" });
          return;
        }
        iconsBesideText.forEach((icon) => checkOffset(icon));
        const hasSlot = branches.some(
          (branch) => branch.node.type === "JSXElement" && getName(branch.node) === "IconSlot" && isBesideText(branch),
        );
        if (isRow && hasSlot && hasUtility(tokens, /^items-center$/)) {
          context.report({ node: node.openingElement, messageId: "centredSlot" });
        }
      },
      Literal(node) {
        if (typeof node.value === "string") checkSelectors(node, node.value);
      },
      TemplateElement(node) {
        checkSelectors(node, node.value.cooked ?? node.value.raw);
      },
    };
  },
};
