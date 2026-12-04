import type { Column, TreeNode, VisibleRow } from "./tree-model";
import { TreeTable } from "./tree-table";

export const TREE_TABLE_TAG_NAME = "tui-tree-table";

/**
 * Self-contained Shadow DOM Web Component wrapping TreeTable with fully isolated styling.
 */
export class TreeTableElement extends (typeof HTMLElement !== "undefined"
  ? HTMLElement
  : (class {} as unknown as typeof HTMLElement)) {
  private readonly mountPoint: HTMLDivElement;
  private _columns: Column[] = [];
  private _roots: TreeNode[] = [];
  private table: TreeTable | null = null;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    this.mountPoint = this.ownerDocument.createElement("div");
    this.mountPoint.className = "tui-tree-table-mount";
    shadow.appendChild(this.mountPoint);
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
