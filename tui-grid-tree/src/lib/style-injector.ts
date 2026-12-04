import { TREE_TABLE_STYLES } from "./tree-table-styles";

export { TREE_TABLE_STYLES };
export const STYLE_MARKER_ATTR = "data-tui-tree-table-styles";

/**
 * Ensures the isolated component stylesheet is injected once into the
 * container's root (ShadowRoot for Web Components, or document head in Light DOM).
 */
export function ensureTreeTableStyles(container: HTMLElement): void {
  const doc = container.ownerDocument;
  const root = container.getRootNode();
  const selector = `style[${STYLE_MARKER_ATTR}]`;

  if (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot) {
    if (root.querySelector(selector)) {
      return;
    }
    const style = doc.createElement("style");
    style.setAttribute(STYLE_MARKER_ATTR, "");
    style.textContent = TREE_TABLE_STYLES;
    root.prepend(style);
    return;
  }

  const target = doc.head ?? doc.documentElement;
  if (!target || target.querySelector(selector)) {
    return;
  }
  const style = doc.createElement("style");
  style.setAttribute(STYLE_MARKER_ATTR, "");
  style.textContent = TREE_TABLE_STYLES;
  target.appendChild(style);
}
