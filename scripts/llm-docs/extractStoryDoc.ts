import ts from "typescript";
import { componentExample } from "./componentExample";
import { componentProps } from "./componentProps";
import type { PublicImport, PublicImports, StoryDoc } from "./types";

function resolveNode(node: ts.Node, checker: ts.TypeChecker, seen = new Set<ts.Node>()): ts.Node {
  if (seen.has(node)) throw new Error("Circular story metadata");
  seen.add(node);
  if (ts.isSatisfiesExpression(node) || ts.isAsExpression(node) || ts.isParenthesizedExpression(node)) {
    return resolveNode(node.expression, checker, seen);
  }
  if (ts.isIdentifier(node)) {
    const declaration = checker.getSymbolAtLocation(node)?.valueDeclaration;
    if (declaration && ts.isVariableDeclaration(declaration) && declaration.initializer) {
      return resolveNode(declaration.initializer, checker, seen);
    }
  }
  if (ts.isPropertyAccessExpression(node)) {
    const value = objectFields(node.expression, checker).get(node.name.text);
    if (value) return resolveNode(value, checker, seen);
  }
  return node;
}

function objectFields(node: ts.Node, checker: ts.TypeChecker, seen = new Set<ts.Node>()): Map<string, ts.Node> {
  const object = resolveNode(node, checker);
  if (!ts.isObjectLiteralExpression(object)) throw new Error(`Expected static story object: ${node.getText()}`);
  if (seen.has(object)) throw new Error("Circular story spread");
  const ancestors = new Set(seen).add(object);
  const fields = new Map<string, ts.Node>();
  for (const property of object.properties) {
    if (ts.isSpreadAssignment(property)) {
      for (const [name, value] of objectFields(property.expression, checker, ancestors)) fields.set(name, value);
    } else if (ts.isPropertyAssignment(property) || ts.isMethodDeclaration(property)) {
      const name = property.name;
      const key = ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : name.getText();
      fields.set(key, ts.isPropertyAssignment(property) ? property.initializer : property);
    } else if (ts.isShorthandPropertyAssignment(property)) {
      fields.set(property.name.text, property.name);
    }
  }
  return fields;
}

function textValue(node: ts.Node | undefined, checker: ts.TypeChecker): string | undefined {
  if (!node) return undefined;
  const value = resolveNode(node, checker);
  if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) return value.text;
  if (ts.isBinaryExpression(value) && value.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const left = textValue(value.left, checker);
    const right = textValue(value.right, checker);
    return left === undefined || right === undefined ? undefined : left + right;
  }
  return undefined;
}

function description(fields: Map<string, ts.Node>, kind: string, checker: ts.TypeChecker): string {
  let node = fields.get("parameters");
  for (const key of ["docs", "description", kind]) {
    if (!node) return "";
    node = objectFields(node, checker).get(key);
  }
  return textValue(node, checker) ?? "";
}

function print(node: ts.Node, source: ts.SourceFile): string {
  return ts.createPrinter().printNode(ts.EmitHint.Unspecified, node, source);
}

function codeBlock(code: string): string {
  const fence = "`".repeat(Math.max(3, ...Array.from(code.matchAll(/`+/g), (match) => match[0].length + 1)));
  return `${fence}tsx\n${code}\n${fence}`;
}

function resolveSymbol(symbol: ts.Symbol, checker: ts.TypeChecker): ts.Symbol {
  return symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
}

export async function extractStoryDoc(
  source: ts.SourceFile,
  sourcePath: string,
  storyPath: string,
  checker: ts.TypeChecker,
  imports: PublicImports,
  sourceBase: string | undefined,
  sourceRoot: string,
): Promise<StoryDoc> {
  const defaultExport = source.statements.find(ts.isExportAssignment);
  if (!defaultExport) throw new Error(`Missing story metadata: ${sourcePath}`);
  const meta = objectFields(defaultExport.expression, checker);
  const title = textValue(meta.get("title"), checker);
  if (!title) throw new Error(`Cannot resolve story title: ${sourcePath}`);
  const name = title.split("/").at(-1) ?? title;
  const category = storyPath.split("/").slice(0, -1).join("/");
  const summary = description(meta, "component", checker);
  const lines = [`# ${name}`, ""];
  if (summary) lines.push(summary, "");
  lines.push(`Story: ${title}`, `Source: ${sourcePath}`, "");
  const sourceUrl = sourceBase && sourceBase + sourcePath;
  if (sourceUrl) lines.push(`[Full source and local helpers](${sourceUrl})`, "");
  const groupedImports = new Map<string, Set<string>>();
  const bindingsByName = new Map<string, PublicImport>();
  const componentSources = new Map<PublicImport, ts.SourceFile>();
  const componentNode = meta.get("component");
  let component: PublicImport | undefined;
  let componentSymbol: ts.Symbol | undefined;
  const supportingImports: string[] = [];
  for (const statement of source.statements.filter(ts.isImportDeclaration)) {
    const moduleName = ts.isStringLiteral(statement.moduleSpecifier) ? statement.moduleSpecifier.text : "";
    if (
      moduleName &&
      !moduleName.startsWith(".") &&
      !moduleName.startsWith("@/") &&
      !moduleName.startsWith("storybook") &&
      !moduleName.startsWith("@storybook/")
    ) {
      supportingImports.push(statement.getText(source));
    }
    const clause = statement.importClause;
    const bindings = clause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) continue;
    for (const binding of bindings.elements) {
      const importedName = binding.propertyName?.text ?? binding.name.text;
      if (moduleName === "lucide-react" && !clause?.isTypeOnly && !binding.isTypeOnly)
        bindingsByName.set(binding.name.text, { name: importedName, path: moduleName });
      const symbol = checker.getSymbolAtLocation(binding.name);
      if (!symbol) continue;
      const original = resolveSymbol(symbol, checker);
      const candidates = imports.get(original);
      const entry = candidates?.findLast((candidate) => candidate.name === importedName) ?? candidates?.[0];
      if (!entry) continue;
      if (!clause?.isTypeOnly && !binding.isTypeOnly && original.valueDeclaration) {
        bindingsByName.set(binding.name.text, entry);
        componentSources.set(entry, original.valueDeclaration.getSourceFile());
        if (entry.name === name || (!component && componentNode?.getText(source) === binding.name.text)) {
          component = entry;
          componentSymbol = original;
        }
      }
      const names = groupedImports.get(entry.path) ?? new Set<string>();
      const localName = entry.name === binding.name.text ? entry.name : `${entry.name} as ${binding.name.text}`;
      names.add(`${clause?.isTypeOnly || binding.isTypeOnly ? "type " : ""}${localName}`);
      groupedImports.set(entry.path, names);
    }
  }
  // Some stories render a local fixture that wraps a public component. Only infer a unique public value.
  if (!component) {
    const matches = Array.from(imports).flatMap(([symbol, entries]) => {
      const entry = entries.findLast((candidate) => candidate.name === name);
      return entry && symbol.flags & ts.SymbolFlags.Value ? [{ entry, symbol }] : [];
    });
    if (matches.length === 1) {
      component = matches[0].entry;
      componentSymbol = matches[0].symbol;
      const names = groupedImports.get(component.path) ?? new Set<string>();
      names.add(component.name);
      groupedImports.set(component.path, names);
    }
  }
  const documentation = componentSymbol
    ? ts.displayPartsToString(componentSymbol.getDocumentationComment(checker))
    : "";
  const props = componentProps(componentSymbol, checker, sourceRoot);
  // Index the public parts used in this story without treating unrelated demo controls as parts.
  const componentSource = component && componentSources.get(component);
  const parts = Array.from(componentSources).flatMap(([entry, file]) =>
    file === componentSource && entry.path === component?.path && entry !== component && /^[A-Z]/.test(entry.name)
      ? [entry.name]
      : [],
  );
  if (groupedImports.size > 0) {
    lines.push("## Public imports", "", "```tsx");
    for (const [path, names] of groupedImports) lines.push(`import { ${[...names].join(", ")} } from "${path}";`);
    lines.push("```", "");
  }
  if (supportingImports.length > 0) {
    lines.push("## Supporting imports", "", "```tsx", ...supportingImports, "```", "");
  }
  const usageIndex = lines.length;
  let printedUsage = false;
  if (props.length) {
    const declarations = props.flatMap(({ name, type, optional, description }) => [
      ...(description ? description.split("\n").map((line) => `  // ${line}`) : []),
      `  ${/^\w+$/.test(name) ? name : JSON.stringify(name)}${optional ? "?" : ""}: ${type};`,
    ]);
    lines.push(
      "## Component props",
      "",
      "Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.",
      "",
      codeBlock(`{\n${declarations.join("\n")}\n}`),
      "",
    );
  }
  for (const [key, heading] of [
    ["component", "Default component"],
    ["argTypes", "Story controls"],
    ["args", "Default args"],
    ["render", "Default render"],
  ]) {
    const value = meta.get(key);
    if (value) lines.push(`## ${heading}`, "", codeBlock(print(value, source)), "");
  }
  lines.push(
    "## Examples",
    "",
    "Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.",
    "",
  );
  const examples: StoryDoc["reference"]["examples"] = {};
  const target = componentNode && checker.getSymbolAtLocation(componentNode);
  const direct = target && resolveSymbol(target, checker) === componentSymbol ? component : undefined;
  const module = checker.getSymbolAtLocation(source);
  if (!module) throw new Error(`Missing story module: ${sourcePath}`);
  for (const exported of checker.getExportsOfModule(module)) {
    if (exported.name === "default") continue;
    const declaration = resolveSymbol(exported, checker).valueDeclaration;
    if (!declaration || !ts.isVariableDeclaration(declaration) || !declaration.initializer) continue;
    const fields = objectFields(declaration.initializer, checker);
    const exampleName = textValue(fields.get("name"), checker) || exported.name;
    const properties: ts.ObjectLiteralElementLike[] = [];
    for (const [key, value] of fields) {
      if (["play", "parameters", "tags", "name"].includes(key)) continue;
      if (ts.isMethodDeclaration(value)) properties.push(value);
      else if (ts.isExpression(value)) properties.push(ts.factory.createPropertyAssignment(key, value));
    }
    lines.push(`### ${exampleName}`, "");
    const exampleDescription = description(fields, "story", checker);
    if (exampleDescription) lines.push(exampleDescription, "");
    const code = print(ts.factory.createObjectLiteralExpression(properties, true), source);
    lines.push(codeBlock(code), "");
    const defaults: string[] = [];
    for (const key of ["args", "render"]) {
      const value = meta.get(key);
      if (value && (key === "args" || !fields.has(key))) defaults.push(`${key}: ${print(value, source)}`);
    }
    const usage = direct && (await componentExample(direct, props, meta, fields, bindingsByName));
    if (usage && !printedUsage) {
      lines.splice(usageIndex, 0, "## React example", "", codeBlock(usage), "");
      printedUsage = true;
    }
    const excerpt = [
      defaults.length ? `const meta = {\n  ${defaults.join(",\n  ")}\n};` : "",
      properties.length ? `export const ${exported.name} = ${code};` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    examples[exported.name] = usage ? { kind: "component", code: usage } : { kind: "story", code: excerpt };
  }
  return {
    reference: {
      name,
      category,
      sourcePath,
      sourceUrl,
      component,
      parts,
      props,
      examples,
      path: `components/${storyPath.replace(/\.stories\.tsx$/, ".md")}`,
      description: summary || documentation.split(/(?<=\.)\s/)[0].replace(/\s+/g, " "),
    },
    content: `${lines.join("\n").trim()}\n`,
  };
}
