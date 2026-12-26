// lint/classNames.ts
function parseClassToken(value) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let index = 0;index < value.length; index += 1) {
    const character = value[index];
    if (character === "[" || character === "(")
      depth += 1;
    else if (character === "]" || character === ")")
      depth -= 1;
    else if (character === ":" && depth === 0) {
      parts.push(value.slice(start, index));
      start = index + 1;
    }
  }
  return { variants: parts, utility: value.slice(start).replace(/^!|!$/g, "") };
}
function parseClassNames(value) {
  return value.split(/\s+/).filter(Boolean).map(parseClassToken);
}
function readClassTokens(node) {
  if (!node)
    return [];
  switch (node.type) {
    case "Literal":
      return typeof node.value === "string" ? parseClassNames(node.value) : [];
    case "TemplateLiteral":
      return [
        ...node.quasis.flatMap((quasi) => parseClassNames(quasi.value.cooked ?? quasi.value.raw)),
        ...node.expressions.flatMap(readClassTokens)
      ];
    case "JSXExpressionContainer":
      return readClassTokens(node.expression);
    case "LogicalExpression":
      return [...readClassTokens(node.left), ...readClassTokens(node.right)];
    case "ConditionalExpression":
      return [...readClassTokens(node.consequent), ...readClassTokens(node.alternate)];
    case "ArrayExpression":
      return node.elements.flatMap(readClassTokens);
    case "CallExpression":
      return node.arguments.flatMap(readClassTokens);
    default:
      return [];
  }
}

// lint/iconTextRule.ts
var ICON_PACKAGES = new Set(["lucide-react"]);
var ICON_NAME = /(?:^|[a-z0-9])Icon$/;
var ICON_COMPONENTS = new Set(["Spinner"]);
var TEXT_ELEMENTS = new Set("a abbr b bdi code dd div dt em h1 h2 h3 h4 h5 h6 i kbd label mark p pre q s small span strong sub sup time u var".split(" "));
var TEXT_COMPONENTS = new Set(["Heading", "HighlightedText", "Text", "Time", "RelativeTime"]);
var ICON_VALUE = /^(?:icon|glyph)$|(?:Icon|Glyph)$/;
var NUDGE = /^-?(?:mt|mb|top|translate-y)-(?:px|0\.5|\[-?[\d.]+(?:px|em|rem)\])$/;
var OWNERS = new Set(["IconSlot", "IconText"]);
var ROW = /^(?:inline-)?(?:flex|grid)$/;
var VERTICAL_OFFSET = /^-?(?:(?:mt|mb|my|top|bottom|inset-y|translate-y)-.+|self-.+|align-.+|h-lh|h-\[1(?:lh|cap)\])$/;
var ICON_SELECTOR = /svg|icon/i;
var NEGATED_SELECTOR = /:not\([^)]*\)/g;
var HIDDEN = /^(?:sr-only|hidden|invisible|absolute|fixed)$/;
var TILE_SIZE = 7;
function getName(element) {
  const { name } = element.openingElement;
  return name.type === "JSXIdentifier" ? name.name : undefined;
}
function getClassTokens(element) {
  for (const attribute of element.openingElement.attributes) {
    if (attribute.type === "JSXAttribute" && attribute.name.name === "className")
      return readClassTokens(attribute.value);
  }
  return [];
}
function hasUtility(tokens, pattern) {
  return tokens.some(({ variants, utility }) => variants.length === 0 && pattern.test(utility));
}
function getBranches(nodes, sides = new Map) {
  return nodes.flatMap((node) => {
    switch (node.type) {
      case "JSXText":
        return node.value.trim() ? [{ node, sides }] : [];
      case "JSXExpressionContainer":
        return getBranches([node.expression], sides);
      case "JSXFragment":
        return getBranches(node.children, sides);
      case "LogicalExpression":
        return node.operator === "&&" ? getBranches([node.right], sides) : [
          ...getBranches([node.left], new Map([...sides, [node, "consequent"]])),
          ...getBranches([node.right], new Map([...sides, [node, "alternate"]]))
        ];
      case "ConditionalExpression":
        return [
          ...getBranches([node.consequent], new Map([...sides, [node, "consequent"]])),
          ...getBranches([node.alternate], new Map([...sides, [node, "alternate"]]))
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
function canMeet(first, second) {
  return [...first.sides].every(([condition, side]) => (second.sides.get(condition) ?? side) === side);
}
function getChildren(element) {
  return getBranches(element.children).map(({ node }) => node);
}
function isHidden(node) {
  return node.type === "JSXElement" && hasUtility(getClassTokens(node), HIDDEN);
}
function isPlacedCell(node) {
  return node.type === "JSXElement" && hasUtility(getClassTokens(node), /^(?:col|row)-start-/);
}
function isStack(tokens) {
  return hasUtility(tokens, /^flex-col/) || hasUtility(tokens, /^(?:inline-)?grid$/) && !tokens.some(({ utility }) => /^(?:grid-cols-|grid-flow-col|auto-cols-)/.test(utility));
}
function isTile(tokens) {
  return tokens.some(({ variants, utility }) => {
    const size = /^size-\[?([\d.]+)(px)?/.exec(utility);
    return variants.length === 0 && size !== null && Number(size[1]) >= (size[2] ? TILE_SIZE * 4 : TILE_SIZE);
  });
}
function isDrawnIcon(element, name) {
  return name === "svg" && !element.openingElement.attributes.some((attribute) => attribute.type === "JSXAttribute" && attribute.name.name === "role");
}
function isIntrinsic(name) {
  return name !== undefined && /^[a-z]/.test(name);
}
var iconTextRule = {
  meta: {
    type: "problem",
    docs: {
      description: "Leave the alignment of an icon with its text to IconText."
    },
    schema: [
      {
        type: "object",
        properties: { media: { type: "array", items: { type: "string" } } },
        additionalProperties: false
      }
    ],
    defaultOptions: [{ media: [] }],
    messages: {
      manualRow: `This row aligns an icon with text by hand. Use <IconText startEnhancer={icon}>, or put the icon in <IconSlot> when the row has more columns. IconText keeps the icon on the text's first line when it wraps; add line="text" to keep the height of the row, and pass align="center" to centre it on the whole text on purpose.`,
      centredSlot: "This row centres its columns, so the icon in IconSlot leaves the first line when the text wraps. Use items-start or items-baseline.",
      iconOffset: "`{{utility}}` moves an icon away from the line its component puts it on. Remove it and pass the icon to IconText, to the component's own icon slot, or to IconSlot."
    }
  },
  create(context) {
    const icons = new Set;
    const [{ media = [] } = {}] = context.options;
    function isIcon(node) {
      if (node.type !== "JSXElement")
        return false;
      const name = getName(node);
      return name !== undefined && !media.includes(name) && (isDrawnIcon(node, name) || icons.has(name) || ICON_COMPONENTS.has(name) || !OWNERS.has(name) && ICON_NAME.test(name));
    }
    function getHeldElements(node) {
      let scope = context.sourceCode.getScope(node);
      while (scope && !scope.set.has(node.name))
        scope = scope.upper;
      const definition = scope?.set.get(node.name)?.defs[0]?.node;
      if (definition?.type !== "VariableDeclarator" || !definition.init)
        return [];
      return getBranches([definition.init]).map((branch) => branch.node).filter((held) => held.type === "JSXElement");
    }
    function isIconOnly(node) {
      if (node.type === "Identifier") {
        const held = getHeldElements(node);
        return held.length > 0 ? held.every(isIconOnly) : ICON_VALUE.test(node.name);
      }
      if (node.type === "MemberExpression")
        return node.property.type === "Identifier" && ICON_VALUE.test(node.property.name);
      if (node.type !== "JSXElement")
        return false;
      if (isIcon(node))
        return true;
      if (!["span", "div", "i"].includes(getName(node) ?? ""))
        return false;
      if (isTile(getClassTokens(node)))
        return false;
      const children = getChildren(node);
      return children.length > 0 && children.every(isIconOnly);
    }
    function isText(node) {
      switch (node.type) {
        case "JSXText":
        case "Literal":
        case "TemplateLiteral":
        case "BinaryExpression":
          return true;
        case "CallExpression":
          return !/(?:^|\.)(?:map|flatMap|render\w*)$/.test(context.sourceCode.getText(node.callee));
        case "MemberExpression":
          return !isIconOnly(node);
        case "Identifier":
          return !isIconOnly(node) && getHeldElements(node).length === 0;
        case "JSXElement": {
          const name = getName(node);
          if (name === undefined)
            return false;
          if (TEXT_COMPONENTS.has(name))
            return true;
          return TEXT_ELEMENTS.has(name) && !hasUtility(getClassTokens(node), HIDDEN) && getChildren(node).some(isText);
        }
        default:
          return false;
      }
    }
    const reported = new Set;
    function checkOffset(element, pattern = VERTICAL_OFFSET) {
      if (element.type !== "JSXElement" || reported.has(element))
        return;
      if (pattern === NUDGE && hasUtility(getClassTokens(element), /^absolute$/))
        return;
      const nested = isIcon(element) ? [] : getChildren(element).filter(isIconOnly);
      const token = getClassTokens(element).find(({ variants, utility }) => !variants.some((variant) => variant.startsWith("[")) && pattern.test(utility));
      if (token) {
        reported.add(element);
        context.report({ node: element.openingElement, messageId: "iconOffset", data: { utility: token.utility } });
      } else
        nested.forEach((child) => checkOffset(child, pattern));
    }
    function checkSelectors(node, value) {
      if (!ICON_SELECTOR.test(value))
        return;
      const token = parseClassNames(value).find(({ variants, utility }) => variants.some((variant) => /^(?:\*{1,2}|\[)/.test(variant) && ICON_SELECTOR.test(variant.replace(NEGATED_SELECTOR, ""))) && VERTICAL_OFFSET.test(utility));
      if (token)
        context.report({ node, messageId: "iconOffset", data: { utility: token.utility } });
    }
    return {
      ImportDeclaration(node) {
        if (!ICON_PACKAGES.has(node.source.value))
          return;
        for (const specifier of node.specifiers)
          icons.add(specifier.local.name);
      },
      JSXElement(node) {
        if (isIconOnly(node))
          checkOffset(node, NUDGE);
        const branches = getBranches(node.children);
        const texts = branches.filter((branch) => isText(branch.node));
        if (texts.length === 0)
          return;
        const tokens = getClassTokens(node);
        if (isStack(tokens))
          return;
        const isBesideText = (branch) => {
          if (isPlacedCell(branch.node))
            return false;
          const others = branches.filter((other) => other !== branch && canMeet(branch, other) && !isHidden(other.node));
          const index = branches.indexOf(branch);
          const before = others.findLast((other) => branches.indexOf(other) < index);
          const after = others.find((other) => branches.indexOf(other) > index);
          return [before, after].some((other) => other !== undefined && isText(other.node));
        };
        const iconsBesideText = branches.filter(isBesideText).map((branch) => branch.node).filter(isIconOnly);
        const isRow = isIntrinsic(getName(node)) && !hasUtility(tokens, /^size-/) && tokens.some(({ utility }) => ROW.test(utility));
        if (isRow && iconsBesideText.length > 0) {
          context.report({ node: node.openingElement, messageId: "manualRow" });
          return;
        }
        iconsBesideText.forEach((icon) => checkOffset(icon));
        const hasSlot = branches.some((branch) => branch.node.type === "JSXElement" && getName(branch.node) === "IconSlot" && isBesideText(branch));
        if (isRow && hasSlot && hasUtility(tokens, /^items-center$/)) {
          context.report({ node: node.openingElement, messageId: "centredSlot" });
        }
      },
      Literal(node) {
        if (typeof node.value === "string")
          checkSelectors(node, node.value);
      },
      TemplateElement(node) {
        checkSelectors(node, node.value.cooked ?? node.value.raw);
      }
    };
  }
};

// lint/index.ts
var plugin = {
  meta: { name: "shadcn" },
  rules: { "icon-text": iconTextRule }
};
var index_default = plugin;
export {
  index_default as default
};
