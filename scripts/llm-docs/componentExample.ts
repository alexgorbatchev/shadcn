import { format } from "oxfmt";
import ts from "typescript";
import type { ComponentProp, PublicImport } from "./types";

type Fields = Map<string, ts.Node>;
type Bindings = Map<string, PublicImport>;

interface ISpread {
  parameter: string;
  attributes: string;
  keys: Set<string>;
}

function literal(value: ts.Expression): boolean {
  if (ts.isArrayLiteralExpression(value)) return value.elements.every(literal);
  if (ts.isObjectLiteralExpression(value)) {
    return value.properties.every(
      (property) =>
        ts.isPropertyAssignment(property) && !ts.isComputedPropertyName(property.name) && literal(property.initializer),
    );
  }
  return (
    ts.isStringLiteral(value) ||
    ts.isNumericLiteral(value) ||
    value.kind === ts.SyntaxKind.TrueKeyword ||
    value.kind === ts.SyntaxKind.FalseKeyword ||
    value.kind === ts.SyntaxKind.NullKeyword
  );
}

// Keep the original JSX, replacing only verified spreads of the render parameter.
// Reject references to fixtures, closures and expressions that need a story's scope.
function staticMarkup(node: ts.Expression, bindings: Bindings, used: Bindings, spread?: ISpread): string | undefined {
  const root = ts.isParenthesizedExpression(node) ? node.expression : node;
  if (!ts.isJsxElement(root) && !ts.isJsxSelfClosingElement(root) && !ts.isJsxFragment(root)) return;
  const replacements: ts.JsxSpreadAttribute[] = [];
  function check(child: ts.Node): boolean {
    if (ts.isJsxText(child)) return true;
    if (ts.isJsxFragment(child)) return child.children.every(check);
    if (ts.isJsxExpression(child)) return !child.dotDotDotToken && (!child.expression || check(child.expression));
    if (ts.isJsxElement(child)) return check(child.openingElement) && child.children.every(check);
    if (ts.isJsxSelfClosingElement(child) || ts.isJsxOpeningElement(child)) {
      if (!ts.isIdentifier(child.tagName) || child.typeArguments) return false;
      const name = child.tagName.text;
      if (!/^[a-z]/.test(name)) {
        const binding = bindings.get(name);
        if (!binding) return false;
        used.set(name, binding);
      }
      const attrs = child.attributes.properties;
      if (
        spread &&
        attrs.some(ts.isJsxSpreadAttribute) &&
        attrs.some((attr) => ts.isJsxAttribute(attr) && spread.keys.has(attr.name.getText()))
      )
        return false;
      return attrs.every(check);
    }
    if (ts.isJsxAttribute(child)) return !child.initializer || check(child.initializer);
    if (ts.isJsxSpreadAttribute(child)) {
      if (!spread || !ts.isIdentifier(child.expression) || child.expression.text !== spread.parameter) return false;
      replacements.push(child);
      return true;
    }
    return ts.isExpression(child) && literal(child);
  }
  if (!check(root)) return;
  let markup = root.getText();
  const start = root.getStart();
  if (spread) {
    for (const attr of replacements.reverse()) {
      markup = markup.slice(0, attr.getStart() - start) + spread.attributes + markup.slice(attr.end - start);
    }
  }
  return markup;
}

function imports(used: Bindings): string {
  const grouped = new Map<string, string[]>();
  for (const [local, { name, path }] of used) {
    const names = grouped.get(path) ?? [];
    names.push(name === local ? name : `${name} as ${local}`);
    grouped.set(path, names);
  }
  return Array.from(grouped, ([path, names]) => `import { ${names.join(", ")} } from "${path}";`).join("\n");
}

export async function componentExample(
  component: PublicImport,
  props: ComponentProp[],
  meta: Fields,
  story: Fields,
  bindings: Bindings,
): Promise<string | undefined> {
  const args = new Map<string, ts.Expression>();
  for (const fields of [meta, story]) {
    if (fields.has("decorators")) return;
    const values = fields.get("args");
    if (!values) continue;
    if (!ts.isObjectLiteralExpression(values)) return;
    for (const property of values.properties) {
      if (!ts.isPropertyAssignment(property) || !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)))
        return;
      args.set(property.name.text, property.initializer);
    }
  }
  const attributes: string[] = [];
  const used: Bindings = new Map();
  let children: string | undefined;
  for (const [key, value] of args) {
    if (!/^[A-Za-z][\w-]*$/.test(key)) return;
    if (
      /^on[A-Z]/.test(key) &&
      value.getText() === "fn()" &&
      !props.some((prop) => prop.name === key && !prop.optional)
    )
      continue;
    if (!literal(value)) {
      if (key !== "children") return;
      children = staticMarkup(value, bindings, used);
      if (children === undefined) return;
      if (children.startsWith("<>")) children = children.slice(2, -3);
      continue;
    }
    const text = ts.isStringLiteral(value) && !/["&\\\r\n]/.test(value.text) ? value.text : undefined;
    if (key === "children") {
      children = text && text.trim() === text && !/[<>{}]/.test(text) ? text : `{${value.getText()}}`;
    } else if (value.kind === ts.SyntaxKind.TrueKeyword) attributes.push(key);
    else attributes.push(text === undefined ? `${key}={${value.getText()}}` : `${key}="${text}"`);
  }
  const render = story.get("render") ?? meta.get("render");
  let markup: string | undefined;
  if (render) {
    if (
      children !== undefined ||
      !ts.isArrowFunction(render) ||
      ts.isBlock(render.body) ||
      render.parameters.length > 1
    )
      return;
    const [param] = render.parameters;
    if (param && (!ts.isIdentifier(param.name) || param.initializer || param.dotDotDotToken)) return;
    const spread = param && {
      parameter: param.name.getText(),
      attributes: attributes.join(" "),
      keys: new Set(args.keys()),
    };
    markup = staticMarkup(render.body, bindings, used, spread);
    if (!markup || ![...used.values()].some((entry) => entry.path === component.path)) return;
  } else {
    used.set(component.name, component);
    const start = [component.name, ...attributes].join(" ");
    markup = children === undefined ? `<${start} />` : `<${start}>${children}</${component.name}>`;
  }
  const source = `${imports(used)}\n\nexport function Example() {\n  return (${markup});\n}`;
  const result = await format("Example.tsx", source, { printWidth: 90 });
  if (result.errors.length) throw new Error(`Invalid React example for ${component.name}: ${result.errors[0].message}`);
  return result.code.trimEnd();
}
