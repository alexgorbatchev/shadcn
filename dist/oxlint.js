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

// lint/noHandStylingRule.ts
var LAYOUT_UTILITY = /^(?:text-(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)|border-(?:collapse|separate|spacing-.+))$/;
var VISUAL_UTILITY = new RegExp(`^-?(?:${[
  "(?:bg|from|via|to|accent|caret|fill|stroke|opacity|mix-blend|backdrop)-.*",
  "(?:blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|saturate|sepia)(?:-.+)?",
  "(?:text|font|leading|tracking|decoration|underline-offset)-.+",
  "underline|overline|line-through|no-underline|uppercase|lowercase|capitalize|normal-case|italic|not-italic",
  "(?:tabular|proportional|lining|oldstyle|normal)-nums|slashed-zero|ordinal|(?:diagonal|stacked)-fractions",
  "(?:border|divide|rounded|shadow|inset-shadow|ring|inset-ring|outline)(?:-.+)?",
  "(?:cursor|animate|duration|ease|delay)-.+|transition(?:-.+)?"
].join("|")})$`);
var VISUAL_PROPERTY = /^\[(?:color|background|border|box-shadow|outline|opacity|filter|font|letter-spacing|line-height|text-(?:decoration|transform|shadow)|cursor|fill|stroke|transition|animation)[\w-]*:/;
var VISUAL_STYLE = /^(?:color|background|border|boxShadow|outline|opacity|filter|font|letterSpacing|lineHeight|text(?:Decoration|Transform|Shadow)|cursor|fill|stroke|transition|animation)(?:[A-Z]\w*)?$/;
var CLASS_ATTRIBUTE = /^(?:className|\w*ClassNames?|classNames)$/;
var LAYOUT_STYLE = /^border(?:Collapse|Spacing)$/;
function isVisual({ utility }) {
  if (utility.startsWith("["))
    return VISUAL_PROPERTY.test(utility);
  return VISUAL_UTILITY.test(utility) && !LAYOUT_UTILITY.test(utility);
}
function getKey(property) {
  if (property.key.type === "Literal")
    return String(property.key.value);
  return !property.computed && property.key.type === "Identifier" ? property.key.name : undefined;
}
function getProperties(node) {
  return node.properties.filter((property) => property.type === "Property");
}
function getName2(name) {
  if (name.type === "JSXMemberExpression")
    return `${getName2(name.object)}.${name.property.name}`;
  if (name.type === "JSXNamespacedName")
    return `${name.namespace.name}:${name.name.name}`;
  return name.type === "JSXIdentifier" ? name.name : "this";
}
function isDrawing(node) {
  for (let current = node;current; current = current.parent) {
    if (current.type === "JSXElement" && getName2(current.openingElement.name) === "svg")
      return true;
  }
  return false;
}
function isVariantCall(node) {
  return node.callee.type === "Identifier" && node.callee.name === "cva";
}
function readVariants(call, read) {
  const [base, config] = call.arguments;
  if (config?.type !== "ObjectExpression")
    return read(base);
  const isClass = (name) => name === "class" || name === "className";
  return [
    ...read(base),
    ...getProperties(config).flatMap(({ key, value }) => {
      const name = key.type === "Identifier" ? key.name : undefined;
      if (name === "variants" && value.type === "ObjectExpression")
        return getProperties(value).flatMap((variant) => read(variant.value));
      if (name !== "compoundVariants" || value.type !== "ArrayExpression")
        return [];
      return value.elements.flatMap((entry) => entry?.type === "ObjectExpression" ? getProperties(entry).flatMap((property) => isClass(getKey(property)) ? read(property.value) : []) : []);
    })
  ];
}
function readCalled(callee, read) {
  return callee?.type === "CallExpression" && isVariantCall(callee) ? readVariants(callee, read) : [];
}
var noHandStylingRule = {
  meta: {
    type: "problem",
    docs: {
      description: "Leave the look of every part to the library's components; an application only lays them out."
    },
    schema: [],
    messages: {
      element: "`{{style}}` styles a plain <{{name}}> by hand. Use the library component closest to this part, such as Text, Heading, Badge, Item, Card or PageBar; if none fits, add one to the library. Classes that only place or size an element are fine.",
      component: "`{{style}}` changes the look of <{{name}}>. Use one of its variants or props; if none fits, add a variant to the library. Classes that only place or size a component are fine."
    }
  },
  create(context) {
    function resolve(node) {
      let scope = context.sourceCode.getScope(node);
      while (scope && !scope.set.has(node.name))
        scope = scope.upper;
      const definition = scope?.set.get(node.name)?.defs[0]?.node;
      return definition?.type === "VariableDeclarator" && definition.id.type === "Identifier" ? definition.init ?? undefined : undefined;
    }
    function readClasses(node, seen = new Set) {
      if (!node || seen.has(node))
        return [];
      const next = new Set([...seen, node]);
      const read = (child) => readClasses(child, next);
      switch (node.type) {
        case "Literal":
          return typeof node.value === "string" ? parseClassNames(node.value) : [];
        case "TemplateLiteral":
          return [
            ...node.quasis.flatMap((quasi) => parseClassNames(quasi.value.cooked ?? quasi.value.raw)),
            ...node.expressions.flatMap(read)
          ];
        case "JSXExpressionContainer":
        case "TSAsExpression":
        case "TSSatisfiesExpression":
        case "TSNonNullExpression":
          return read(node.expression);
        case "LogicalExpression":
          return [...node.operator === "&&" ? [] : read(node.left), ...read(node.right)];
        case "BinaryExpression":
          return node.operator === "+" ? [...read(node.left), ...read(node.right)] : [];
        case "ConditionalExpression":
          return [...read(node.consequent), ...read(node.alternate)];
        case "ArrayExpression":
          return node.elements.flatMap(read);
        case "ObjectExpression":
          return getProperties(node).flatMap((property) => read(property.value));
        case "Identifier":
          return read(resolve(node));
        case "MemberExpression": {
          const held = node.object.type === "Identifier" ? resolve(node.object) : undefined;
          const map = held?.type === "TSAsExpression" || held?.type === "TSSatisfiesExpression" ? held.expression : held;
          if (map?.type !== "ObjectExpression")
            return read(map);
          const { property } = node;
          const key = !node.computed && property.type === "Identifier" ? property.name : undefined;
          return getProperties(map).filter((entry) => key === undefined || getKey(entry) === key).flatMap((entry) => read(entry.value));
        }
        case "CallExpression":
          if (isVariantCall(node))
            return readVariants(node, read);
          return [
            ...node.arguments.flatMap((argument) => argument.type === "ObjectExpression" ? getProperties(argument).flatMap((property) => parseClassNames(getKey(property) ?? "")) : read(argument)),
            ...node.callee.type === "Identifier" ? readCalled(resolve(node.callee), read) : []
          ];
        default:
          return [];
      }
    }
    function findStyle(node) {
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
          return getProperties(node).map(getKey).find((key) => key !== undefined && VISUAL_STYLE.test(key) && !LAYOUT_STYLE.test(key));
        default:
          return;
      }
    }
    return {
      JSXOpeningElement(node) {
        for (const attribute of node.attributes) {
          if (attribute.type !== "JSXAttribute")
            continue;
          const attributeName = String(attribute.name.name);
          const token = CLASS_ATTRIBUTE.test(attributeName) ? readClasses(attribute.value).find(isVisual) : undefined;
          const style = token?.utility ?? (attributeName === "style" ? findStyle(attribute.value) : undefined);
          if (style === undefined || isDrawing(node.parent))
            continue;
          const name = getName2(node.name);
          context.report({
            node: attribute,
            messageId: /^[a-z]/.test(name) && !name.includes(".") ? "element" : "component",
            data: { style, name }
          });
          return;
        }
      }
    };
  }
};

// lint/componentJsx.ts
function readAttribute(element, name) {
  for (let index = element.attributes.length - 1;index >= 0; index--) {
    const attribute = element.attributes[index];
    if (attribute.type === "JSXSpreadAttribute")
      return;
    if (attribute.name.type === "JSXIdentifier" && attribute.name.name === name)
      return attribute;
  }
}
function attributeValue(attribute) {
  const value = attribute?.value;
  return value?.type === "JSXExpressionContainer" ? value.expression : value;
}
function findDefinition(context, node, name) {
  let scope = context.sourceCode.getScope(node);
  while (scope && !scope.set.has(name))
    scope = scope.upper;
  const definitions = scope?.set.get(name)?.defs;
  return definitions?.length === 1 ? definitions[0] : undefined;
}

// lint/possibleComponentReimplementationRule.ts
function keyHandler(context, element) {
  const handler = attributeValue(readAttribute(element, "onKeyDown") ?? readAttribute(element, "onKeyDownCapture"));
  if (handler?.type !== "Identifier")
    return handler;
  const definition = findDefinition(context, handler, handler.name)?.node;
  if (definition?.type === "FunctionDeclaration")
    return definition;
  if (definition?.type === "VariableDeclarator" && definition.parent?.type === "VariableDeclaration" && definition.parent.kind === "const")
    return definition.init;
}
function isEventKey(node, eventName) {
  return node.type === "MemberExpression" && node.object.type === "Identifier" && node.object.name === eventName && (!node.computed && node.property.type === "Identifier" && node.property.name === "key" || node.computed && node.property.type === "Literal" && node.property.value === "key");
}
function handlesKey(context, element, keys) {
  const handler = keyHandler(context, element);
  if (handler?.type !== "ArrowFunctionExpression" && handler?.type !== "FunctionExpression" && handler?.type !== "FunctionDeclaration")
    return false;
  const [event] = handler.params;
  if (event?.type !== "Identifier")
    return false;
  const eventName = event.name;
  function visit(node) {
    if (node.type === "ArrowFunctionExpression" || node.type === "FunctionExpression" || node.type === "FunctionDeclaration")
      return false;
    if (node.type === "Literal" && typeof node.value === "string" && keys.includes(node.value)) {
      const parent = node.parent;
      if (parent?.type === "BinaryExpression" && ["===", "!==", "==", "!="].includes(parent.operator))
        return isEventKey(parent.left === node ? parent.right : parent.left, eventName);
      if (parent?.type === "SwitchCase" && parent.test === node && parent.parent?.type === "SwitchStatement")
        return isEventKey(parent.parent.discriminant, eventName);
    }
    return (context.sourceCode.visitorKeys[node.type] ?? []).some((key) => {
      const child = Reflect.get(node, key);
      return Array.isArray(child) ? child.some((item) => item && visit(item)) : child ? visit(child) : false;
    });
  }
  return handler.body !== null && visit(handler.body);
}
function candidate(context, node) {
  const role = attributeValue(readAttribute(node, "role"));
  if (role?.type !== "Literal")
    return;
  if (role.value === "dialog" || role.value === "alertdialog") {
    const modal = attributeValue(readAttribute(node, "aria-modal"));
    if (modal?.type === "Literal" && (modal.value === true || modal.value === "true") && handlesKey(context, node, ["Escape"]))
      return role.value === "alertdialog" ? "AlertDialog" : "Dialog";
  }
  if (role.value === "combobox" && readAttribute(node, "aria-expanded") && readAttribute(node, "aria-controls") && handlesKey(context, node, ["ArrowUp", "ArrowDown"]))
    return "Combobox";
  if (role.value === "listbox" && readAttribute(node, "aria-activedescendant") && handlesKey(context, node, ["ArrowUp", "ArrowDown"]))
    return "Select or Combobox";
}
var possibleComponentReimplementationRule = {
  meta: {
    type: "suggestion",
    docs: { description: "Flag native JSX that appears to implement a library component's keyboard behavior." },
    schema: [],
    messages: {
      reimplementation: "This control implements keyboard behavior for a composite widget. Check whether shadcn {{replacement}} can replace it."
    }
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier" || !/^[a-z][a-z0-9]*$/.test(node.name.name))
          return;
        const replacement = candidate(context, node);
        if (replacement)
          context.report({ node: node.name, messageId: "reimplementation", data: { replacement } });
      }
    };
  }
};

// lint/preferLibraryComponentRule.ts
var PRIMITIVES = new Map([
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
  ["tooltip", "Tooltip"]
]);
var PRIMITIVE_COMPONENTS = new Set(PRIMITIVES.values());
var TEXT_INPUT_TYPES = new Set(["text", "email", "password", "search", "tel", "url"]);
function directReplacement(element) {
  if (element.name.type !== "JSXIdentifier")
    return;
  switch (element.name.name) {
    case "button":
      return "Button";
    case "textarea":
      return "Textarea";
    case "select":
      if (element.attributes.some((attribute) => attribute.type === "JSXSpreadAttribute" || attribute.name.type === "JSXIdentifier" && ["multiple", "size"].includes(attribute.name.name)))
        return;
      return "Select";
    case "input": {
      const type = attributeValue(readAttribute(element, "type"));
      if (type === undefined && element.attributes.every((attribute) => attribute.type !== "JSXSpreadAttribute"))
        return "Input";
      if (type?.type !== "Literal" || typeof type.value !== "string")
        return;
      const inputType = type.value.toLowerCase();
      if (inputType === "checkbox")
        return "Checkbox";
      if (TEXT_INPUT_TYPES.has(inputType))
        return "Input";
    }
  }
}
function isLibraryRenderTarget(context, element) {
  let isNavigationRender = false;
  for (let node = element.parent.parent;node; node = node.parent) {
    if (node.type === "JSXElement" || node.type === "JSXFragment")
      return false;
    if (node.type === "Property" && !node.computed && node.key.type === "Identifier" && node.key.name === "render")
      isNavigationRender = true;
    if (node.type !== "JSXAttribute" || node.parent?.type !== "JSXOpeningElement")
      continue;
    const owner = node.parent.name;
    if (owner.type !== "JSXIdentifier" || node.name.type !== "JSXIdentifier")
      return false;
    const definition = findDefinition(context, node, owner.name);
    const specifier = definition?.node;
    if (specifier?.type !== "ImportSpecifier" || specifier.parent?.type !== "ImportDeclaration" || specifier.parent.source.value !== "@alexgorbatchev/shadcn")
      return false;
    if (specifier.imported.type !== "Identifier")
      return false;
    return ["Item", "ItemLink"].includes(specifier.imported.name) && node.name.name === "render" || specifier.imported.name === "AppShell" && node.name.name === "navigation" && isNavigationRender;
  }
  return false;
}
function primitiveReplacement(source) {
  const subpath = /^(?:@base-ui\/react\/|@base-ui-components\/react\/|@radix-ui\/react-)([^/]+)$/.exec(source)?.[1];
  return subpath ? PRIMITIVES.get(subpath) : undefined;
}
function barrelReplacement(source, imported) {
  if (imported === "Menu" && source !== "radix-ui")
    return "DropdownMenu";
  if (PRIMITIVE_COMPONENTS.has(imported))
    return imported;
}
var preferLibraryComponentRule = {
  meta: {
    type: "suggestion",
    docs: { description: "Use the library component for native controls and headless primitives it already provides." },
    schema: [],
    messages: {
      native: "Use shadcn {{replacement}} for this <{{tag}}> control.",
      primitive: "Use shadcn {{replacement}} instead of importing the underlying headless primitive."
    }
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.importKind === "type")
          return;
        const source = node.source.value;
        const fromSubpath = primitiveReplacement(source);
        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportSpecifier" && specifier.importKind === "type")
            continue;
          const imported = specifier.type === "ImportSpecifier" && specifier.imported.type === "Identifier" ? specifier.imported.name : undefined;
          const fromBarrel = imported && ["@base-ui/react", "@base-ui-components/react", "radix-ui"].includes(source) ? barrelReplacement(source, imported) : undefined;
          const replacement = fromSubpath ?? fromBarrel;
          if (replacement)
            context.report({ node: specifier, messageId: "primitive", data: { replacement } });
        }
      },
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier")
          return;
        const replacement = directReplacement(node);
        if (!replacement || replacement === "Button" && isLibraryRenderTarget(context, node))
          return;
        context.report({ node: node.name, messageId: "native", data: { replacement, tag: node.name.name } });
      }
    };
  }
};

// lint/index.ts
var plugin = {
  meta: { name: "shadcn" },
  rules: {
    "icon-text": iconTextRule,
    "no-hand-styling": noHandStylingRule,
    "prefer-library-component": preferLibraryComponentRule,
    "possible-component-reimplementation": possibleComponentReimplementationRule
  }
};
var index_default = plugin;
export {
  index_default as default
};
