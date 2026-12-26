import type { ESTree } from "@oxlint/plugins";

type AnyNode = ESTree.Node;

/** One class as written, split into its variants (`sm`, `[&_svg]`) and the utility they apply. */
export interface IClassToken {
  variants: readonly string[];
  utility: string;
}

/** Splits at the colons outside brackets and parentheses: `sm:[&_svg]:top-[calc(1px)]` has two variants. */
export function parseClassToken(value: string): IClassToken {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < value.length; index += 1) {
    const character = value[index];
    if (character === "[" || character === "(") depth += 1;
    else if (character === "]" || character === ")") depth -= 1;
    else if (character === ":" && depth === 0) {
      parts.push(value.slice(start, index));
      start = index + 1;
    }
  }
  return { variants: parts, utility: value.slice(start).replace(/^!|!$/g, "") };
}

export function parseClassNames(value: string): IClassToken[] {
  return value.split(/\s+/).filter(Boolean).map(parseClassToken);
}

/** Every class a `className` value can produce, following conditions, templates, arrays and the arguments of `cn`. */
export function readClassTokens(node: AnyNode | null | undefined): IClassToken[] {
  if (!node) return [];
  switch (node.type) {
    case "Literal":
      return typeof node.value === "string" ? parseClassNames(node.value) : [];
    case "TemplateLiteral":
      return [
        ...node.quasis.flatMap((quasi) => parseClassNames(quasi.value.cooked ?? quasi.value.raw)),
        ...node.expressions.flatMap(readClassTokens),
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
