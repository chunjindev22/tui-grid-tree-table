import { ensureTreeTableStyles } from "./style-injector";
import type { Column, TreeNode, VisibleRow } from "./tree-model";
import { TreeRenderer } from "./tree-renderer";
import { TreeState } from "./tree-state";

/**
 * Renders a tree table into `container`.
 * Cell text is set with textContent, so data is never parsed as HTML.
 * Cells are plain DOM text nodes, so the browser's native drag selection
 * highlights text inside a cell. Mouse handlers do not call preventDefault
 * on cell content.
 */
export class TreeTable {
  private readonly state: TreeState;
  private readonly renderer: TreeRenderer;

  constructor(
    container: HTMLElement,
    columns: Column[],
    roots: TreeNode[],
  ) {
    ensureTreeTableStyles(container);
    this.state = new TreeState(roots);
    this.renderer = new TreeRenderer(container, columns, (id) => this.toggle(id));
    this.render();
  }

  expandAll(): void {
    if (this.state.expandAll()) {
      this.render();
    }
  }

  collapseAll(): void {
    if (this.state.collapseAll()) {
      this.render();
    }
  }

  toggle(id: string): void {
    if (this.state.toggle(id)) {
      this.render();
    }
  }

  /** Visible rows for the current expansion state. */
  visibleRows(): VisibleRow[] {
    return this.state.visibleRows();
  }

  private render(): void {
    this.renderer.render(this.state.visibleRows());
  }
}
