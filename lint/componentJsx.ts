import type { Context, Definition, ESTree, Scope } from "@oxlint/plugins";

export function readAttribute(element: ESTree.JSXOpeningElement, name: string): ESTree.JSXAttribute | undefined {
  for (let index = element.attributes.length - 1; index >= 0; index--) {
    const attribute = element.attributes[index];
    if (attribute.type === "JSXSpreadAttribute") return undefined;
    if (attribute.name.type === "JSXIdentifier" && attribute.name.name === name) return attribute;
  }
}

export function attributeValue(attribute: ESTree.JSXAttribute | undefined): ESTree.Node | null | undefined {
  const value = attribute?.value;
  return value?.type === "JSXExpressionContainer" ? value.expression : value;
}

export function findDefinition(context: Context, node: ESTree.Node, name: string): Definition | undefined {
  let scope: Scope | null = context.sourceCode.getScope(node);
  while (scope && !scope.set.has(name)) scope = scope.upper;
  const definitions = scope?.set.get(name)?.defs;
  return definitions?.length === 1 ? definitions[0] : undefined;
}
