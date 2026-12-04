import type { VisibleRow } from "./tree-model";

export interface RowGuideMeta {
  /** For each ancestor depth 0..depth-1, whether a vertical trunk continues past this row. */
  ancestorLines: boolean[];
  /** Whether a vertical guide enters the current slot from above. */
  hasLineAbove: boolean;
  /** Whether a vertical guide exits the current slot downward to a following sibling. */
  hasLineBelow: boolean;
  /** Whether a horizontal connector tick extends right from the current slot. */
  hasHorizontalLine: boolean;
}

/**
 * Computes tree connector guide metadata for a flattened depth-first list of visible rows.
 */
export function computeRowGuides(rows: readonly VisibleRow[]): RowGuideMeta[] {
  const count = rows.length;
  if (count === 0) {
    return [];
  }

  // Backward pass: determine whether each row has a following sibling at the same depth under the same parent.
  const hasNextSibling = new Array<boolean>(count);
  const hasSiblingAtDepth: boolean[] = [];

  for (let i = count - 1; i >= 0; i -= 1) {
    const depth = rows[i].depth;
    hasNextSibling[i] = Boolean(hasSiblingAtDepth[depth]);
    hasSiblingAtDepth[depth] = true;
    hasSiblingAtDepth.length = depth + 1;
  }

  // Forward pass: derive active ancestor trunk lines and self-slot connectors.
  const result = new Array<RowGuideMeta>(count);
  const activeAncestorLines: boolean[] = [];

  for (let i = 0; i < count; i += 1) {
    const depth = rows[i].depth;
    const ancestorLines = activeAncestorLines.slice(0, depth);
    const hasLineAbove = depth > 0 || i > 0;
    const hasLineBelow = hasNextSibling[i];
    const hasHorizontalLine = depth > 0 || hasLineAbove || hasLineBelow;

    result[i] = {
      ancestorLines,
      hasLineAbove,
      hasLineBelow,
      hasHorizontalLine,
    };

    activeAncestorLines[depth] = hasNextSibling[i];
    activeAncestorLines.length = depth + 1;
  }

  return result;
}
