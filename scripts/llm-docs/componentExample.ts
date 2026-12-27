import ts from "typescript";
import type { ComponentProp, PublicImport } from "./types";

type Fields = Map<string, ts.Node>;
type Bindings = Map<string, PublicImport>;

interface ISpread {
  parameter: string;
  attributes: string;
  keys: Set<string>;
  children?: string;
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

// Keep the original JSX, replacing only verified spreads and the corresponding literal child label.
// Reject references to fixtures, closures and expressions that need a story's scope.
function staticMarkup(node: ts.Expression, bindings: Bindings, used: Bindings, spread?: ISpread): string | undefined {
  const root = ts.isParenthesizedExpression(node) ? node.expression : node;
  if (!ts.isJsxElement(root) && !ts.isJsxSelfClosingElement(root) && !ts.isJsxFragment(root)) return;
  const replacements: { node: ts.Node; text: string }[] = [];
  // A story can keep an editable label in args and render it beside an icon. Restrict this to the
  // element receiving the spread so a nested component cannot accidentally lose its children.
  const labelSpread = ts.isJsxElement(root) && root.openingElement.attributes.properties.find(ts.isJsxSpreadAttribute);
  if (spread?.children !== undefined && !labelSpread) return;
  let usedChildren = false;
  function check(child: ts.Node): boolean {
    if (ts.isJsxText(child)) return true;
    if (ts.isJsxFragment(child)) return child.children.every(check);
    if (ts.isJsxExpression(child)) {
      const value = child.expression;
      if (child.dotDotDotToken) return false;
      if (
        spread?.children !== undefined &&
        child.parent === root &&
        value &&
        ts.isPropertyAccessExpression(value) &&
        ts.isIdentifier(value.expression) &&
        value.expression.text === spread.parameter &&
        value.name.text === "children"
      ) {
        usedChildren = true;
        replacements.push({ node: child, text: spread.children });
        return true;
      }
      return !value || check(value);
    }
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
      if (spread.children !== undefined && child !== labelSpread) return false;
      replacements.push({ node: child, text: spread.attributes });
      return true;
    }
    return ts.isExpression(child) && literal(child);
  }
  if (!check(root) || (spread?.children !== undefined && !usedChildren)) return;
  let markup = root.getText();
  const start = root.getStart();
  for (const { node: part, text } of replacements.reverse()) {
    markup = markup.slice(0, part.getStart() - start) + text + markup.slice(part.end - start);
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
    if (!ts.isArrowFunction(render) || ts.isBlock(render.body) || render.parameters.length > 1) return;
    const [param] = render.parameters;
    if (param && (!ts.isIdentifier(param.name) || param.initializer || param.dotDotDotToken)) return;
    const label = args.get("children");
    if (label && (!param || !ts.isStringLiteral(label))) return;
    const spread = param && {
      parameter: param.name.getText(),
      attributes: attributes.join(" "),
      keys: new Set(args.keys()),
      children,
    };
    markup = staticMarkup(render.body, bindings, used, spread);
    if (!markup || ![...used.values()].some((entry) => entry.path === component.path)) return;
  } else {
    used.set(component.name, component);
    const start = [component.name, ...attributes].join(" ");
    markup = children === undefined ? `<${start} />` : `<${start}>${children}</${component.name}>`;
  }
  const source = `${imports(used)}\n\nexport function Example() {\n  return (${markup});\n}`;
  const result = formatExample(source);
  if (!result.success) throw new Error(`Invalid React example for ${component.name}: ${result.stderr.toString()}`);
  return result.stdout.toString().trimEnd();
}

// The repository's own formatter settings must not reach the examples, which are narrower than its source.
function formatExample(source: string) {
  const options = ["--no-script", "--no-config", "--flavor=oxfmt", "--print-width=90", "--stdin-filepath=Example.tsx"];
  return Bun.spawnSync([process.execPath, "fmt", ...options], { stdin: Buffer.from(source) });
}
