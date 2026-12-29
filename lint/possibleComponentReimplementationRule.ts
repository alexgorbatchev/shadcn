import type { Context, ESTree, Rule } from "@oxlint/plugins";
import { attributeValue, findDefinition, readAttribute } from "./componentJsx.ts";

function keyHandler(context: Context, element: ESTree.JSXOpeningElement): ESTree.Node | null | undefined {
  const handler = attributeValue(readAttribute(element, "onKeyDown") ?? readAttribute(element, "onKeyDownCapture"));
  if (handler?.type !== "Identifier") return handler;
  const definition = findDefinition(context, handler, handler.name)?.node;
  if (definition?.type === "FunctionDeclaration") return definition;
  if (
    definition?.type === "VariableDeclarator" &&
    definition.parent?.type === "VariableDeclaration" &&
    definition.parent.kind === "const"
  )
    return definition.init;
}

function isEventKey(node: ESTree.Node, eventName: string): boolean {
  return (
    node.type === "MemberExpression" &&
    node.object.type === "Identifier" &&
    node.object.name === eventName &&
    ((!node.computed && node.property.type === "Identifier" && node.property.name === "key") ||
      (node.computed && node.property.type === "Literal" && node.property.value === "key"))
  );
}

function handlesKey(context: Context, element: ESTree.JSXOpeningElement, keys: readonly string[]): boolean {
  const handler = keyHandler(context, element);
  if (
    handler?.type !== "ArrowFunctionExpression" &&
    handler?.type !== "FunctionExpression" &&
    handler?.type !== "FunctionDeclaration"
  )
    return false;
  const [event] = handler.params;
  if (event?.type !== "Identifier") return false;

  const eventName = event.name;

  function visit(node: ESTree.Node): boolean {
    // A nested callback can have a different event binding.
    if (
      node.type === "ArrowFunctionExpression" ||
      node.type === "FunctionExpression" ||
      node.type === "FunctionDeclaration"
    )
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

function candidate(context: Context, node: ESTree.JSXOpeningElement): string | undefined {
  const role = attributeValue(readAttribute(node, "role"));
  if (role?.type !== "Literal") return;
  if (role.value === "dialog" || role.value === "alertdialog") {
    const modal = attributeValue(readAttribute(node, "aria-modal"));
    if (
      modal?.type === "Literal" &&
      (modal.value === true || modal.value === "true") &&
      handlesKey(context, node, ["Escape"])
    )
      return role.value === "alertdialog" ? "AlertDialog" : "Dialog";
  }
  if (
    role.value === "combobox" &&
    readAttribute(node, "aria-expanded") &&
    readAttribute(node, "aria-controls") &&
    handlesKey(context, node, ["ArrowUp", "ArrowDown"])
  )
    return "Combobox";
  if (
    role.value === "listbox" &&
    readAttribute(node, "aria-activedescendant") &&
    handlesKey(context, node, ["ArrowUp", "ArrowDown"])
  )
    return "Select or Combobox";
}

export const possibleComponentReimplementationRule: Rule = {
  meta: {
    type: "suggestion",
    docs: { description: "Flag native JSX that appears to implement a library component's keyboard behavior." },
    schema: [],
    messages: {
      reimplementation:
        "This control implements keyboard behavior for a composite widget. Check whether shadcn {{replacement}} can replace it.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier" || !/^[a-z][a-z0-9]*$/.test(node.name.name)) return;
        const replacement = candidate(context, node);
        if (replacement) context.report({ node: node.name, messageId: "reimplementation", data: { replacement } });
      },
    };
  },
};
