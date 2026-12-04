export interface TreeNode {
  id: string;
  cells: Record<string, string>;
  children?: TreeNode[];
}

export interface Column {
  key: string;
  title: string;
  /** Column that shows the expand/collapse toggle and indentation. */
  tree?: boolean;
}

export interface VisibleRow {
  node: TreeNode;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
}

/**
 * Returns the rows that should be displayed, in depth-first order.
 * Children of a collapsed node are skipped.
 */
export function flattenVisibleRows(
  roots: readonly TreeNode[],
  expandedIds: ReadonlySet<string>,
): VisibleRow[] {
  const rows: VisibleRow[] = [];

  const walk = (nodes: readonly TreeNode[], depth: number): void => {
    for (const node of nodes) {
      const hasChildren = (node.children?.length ?? 0) > 0;
      const expanded = hasChildren && expandedIds.has(node.id);
      rows.push({ node, depth, hasChildren, expanded });
      if (expanded && node.children) {
        walk(node.children, depth + 1);
      }
    }
  };

  walk(roots, 0);
  return rows;
}

/** Collects the ids of every node that has children. */
export function collectExpandableIds(roots: readonly TreeNode[]): string[] {
  const ids: string[] = [];
  const walk = (nodes: readonly TreeNode[]): void => {
    for (const node of nodes) {
      if (node.children?.length) {
        ids.push(node.id);
        walk(node.children);
      }
    }
  };
  walk(roots);
  return ids;
}
