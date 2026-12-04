import {
  type TreeNode,
  type VisibleRow,
  collectExpandableIds,
  flattenVisibleRows,
} from "./tree-model";

/**
 * Encapsulates expansion state for a tree dataset, decoupled from DOM rendering.
 */
export class TreeState {
  private readonly expandableIds: ReadonlySet<string>;
  private readonly expandedIds = new Set<string>();

  constructor(private readonly roots: readonly TreeNode[]) {
    this.expandableIds = new Set(collectExpandableIds(roots));
  }

  /** Expands all expandable nodes. Returns true if state changed. */
  expandAll(): boolean {
    const previousSize = this.expandedIds.size;
    for (const id of this.expandableIds) {
      this.expandedIds.add(id);
    }
    return this.expandedIds.size !== previousSize;
  }

  /** Collapses all expanded nodes. Returns true if state changed. */
  collapseAll(): boolean {
    if (this.expandedIds.size === 0) {
      return false;
    }
    this.expandedIds.clear();
    return true;
  }

  /** Toggles an expandable node by id. Returns true if state changed. */
  toggle(id: string): boolean {
    if (!this.expandableIds.has(id)) {
      return false;
    }
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
    return true;
  }

  /** Returns visible rows for the current expansion state. */
  visibleRows(): VisibleRow[] {
    return flattenVisibleRows(this.roots, this.expandedIds);
  }
}
