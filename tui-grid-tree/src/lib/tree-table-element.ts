import type { Column, TreeNode, VisibleRow } from "./tree-model";
import { TreeTable } from "./tree-table";

export const TREE_TABLE_TAG_NAME = "tui-tree-table";
const SHADOW_STYLE_MARKER_ATTR = "data-tui-tree-table-style";

/**
 * Shadow DOM Web Component wrapping TreeTable.
 * Loads styles from the external `tui-grid-tree.css` via the `stylesheet`
 * attribute/property, or auto-detects a matching `<link rel="stylesheet">`
 * / `<style>` in the host document — keeping JS bundles completely CSS-free.
 */
export class TreeTableElement extends (typeof HTMLElement !== "undefined"
  ? HTMLElement
  : (class {} as unknown as typeof HTMLElement)) {
  static observedAttributes = ["stylesheet"];

  private readonly shadow: ShadowRoot;
  private readonly mountPoint: HTMLDivElement;
  private _columns: Column[] = [];
  private _roots: TreeNode[] = [];
  private _stylesheet: string | null = null;
  private table: TreeTable | null = null;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
    this.mountPoint = this.ownerDocument.createElement("div");
    this.mountPoint.className = "tui-tree-table-mount";
    this.shadow.appendChild(this.mountPoint);
  }

  connectedCallback(): void {
    this.syncStylesheet();
  }

  attributeChangedCallback(name: string): void {
    if (name === "stylesheet") {
      this.syncStylesheet();
    }
  }

  get stylesheet(): string | null {
    return this._stylesheet ?? this.getAttribute("stylesheet");
  }

  set stylesheet(value: string | null) {
    this._stylesheet = value;
    this.syncStylesheet();
  }

  get columns(): Column[] {
    return this._columns;
  }

  set columns(value: Column[]) {
    this._columns = value;
    this.remount();
  }

  get roots(): TreeNode[] {
    return this._roots;
  }

  set roots(value: TreeNode[]) {
    this._roots = value;
    this.remount();
  }

  expandAll(): void {
    this.table?.expandAll();
  }

  collapseAll(): void {
    this.table?.collapseAll();
  }

  toggle(id: string): void {
    this.table?.toggle(id);
  }

  visibleRows(): VisibleRow[] {
    return this.table ? this.table.visibleRows() : [];
  }

  private syncStylesheet(): void {
    this.shadow.querySelectorAll(`[${SHADOW_STYLE_MARKER_ATTR}]`).forEach((node) => node.remove());

    const doc = this.ownerDocument;
    const explicitHref = this._stylesheet ?? this.getAttribute("stylesheet");
    if (explicitHref) {
      const link = doc.createElement("link");
      link.rel = "stylesheet";
      link.href = explicitHref;
      link.setAttribute(SHADOW_STYLE_MARKER_ATTR, "");
      this.shadow.prepend(link);
      return;
    }

    const matchingLink = doc.querySelector<HTMLLinkElement>(
      'link[rel="stylesheet"][href*="tui-grid-tree"]',
    );
    if (matchingLink) {
      const link = doc.createElement("link");
      link.rel = "stylesheet";
      link.href = matchingLink.getAttribute("href") ?? matchingLink.href;
      link.setAttribute(SHADOW_STYLE_MARKER_ATTR, "");
      this.shadow.prepend(link);
      return;
    }

    const matchingStyle = Array.from(doc.querySelectorAll("style")).find((s) =>
      s.textContent?.includes(".tui-tree-table"),
    );
    if (matchingStyle) {
      const style = doc.createElement("style");
      style.textContent = matchingStyle.textContent;
      style.setAttribute(SHADOW_STYLE_MARKER_ATTR, "");
      this.shadow.prepend(style);
    }
  }

  private remount(): void {
    this.mountPoint.replaceChildren();
    if (this._columns.length === 0) {
      this.table = null;
      return;
    }
    this.table = new TreeTable(this.mountPoint, this._columns, this._roots);
  }
}

/**
 * Registers the `<tui-tree-table>` custom element if it has not already been defined.
 */
export function defineTreeTableElement(tagName: string = TREE_TABLE_TAG_NAME): void {
  if (typeof customElements !== "undefined" && !customElements.get(tagName)) {
    customElements.define(tagName, TreeTableElement);
  }
}
