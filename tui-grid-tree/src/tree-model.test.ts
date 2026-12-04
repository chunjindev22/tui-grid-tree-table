import { describe, expect, it } from "vitest";
import { TreeState } from "./lib/tree-state";
import {
  type TreeNode,
  collectExpandableIds,
  flattenVisibleRows,
} from "./tree-model";

const roots: TreeNode[] = [
  {
    id: "a",
    cells: {},
    children: [
      { id: "a1", cells: {} },
      { id: "a2", cells: {}, children: [{ id: "a2x", cells: {} }] },
    ],
  },
  { id: "b", cells: {} },
];

describe("flattenVisibleRows", () => {
  it("shows only top-level rows when nothing is expanded", () => {
    const rows = flattenVisibleRows(roots, new Set());
    expect(rows.map((r) => r.node.id)).toEqual(["a", "b"]);
    expect(rows[0].hasChildren).toBe(true);
    expect(rows[0].expanded).toBe(false);
    expect(rows[1].hasChildren).toBe(false);
  });

  it("lists children in depth-first order when a parent is expanded", () => {
    const rows = flattenVisibleRows(roots, new Set(["a"]));
    expect(rows.map((r) => r.node.id)).toEqual(["a", "a1", "a2", "b"]);
    expect(rows.map((r) => r.depth)).toEqual([0, 1, 1, 0]);
  });

  it("shows deeper levels only when every ancestor is expanded", () => {
    expect(flattenVisibleRows(roots, new Set(["a2"])).map((r) => r.node.id)).toEqual(["a", "b"]);
    const rows = flattenVisibleRows(roots, new Set(["a", "a2"]));
    expect(rows.map((r) => r.node.id)).toEqual(["a", "a1", "a2", "a2x", "b"]);
    expect(rows[3].depth).toBe(2);
  });
});

describe("collectExpandableIds", () => {
  it("returns only ids of nodes that have children", () => {
    expect(collectExpandableIds(roots)).toEqual(["a", "a2"]);
  });

  it("handles empty roots and nodes with empty children arrays as leaves", () => {
    const data: TreeNode[] = [
      { id: "empty-parent", cells: {}, children: [] },
      { id: "leaf", cells: {} },
    ];
    expect(flattenVisibleRows([], new Set())).toEqual([]);
    expect(collectExpandableIds([])).toEqual([]);
    expect(collectExpandableIds(data)).toEqual([]);

    const rows = flattenVisibleRows(data, new Set(["empty-parent"]));
    expect(rows.map((r) => ({ id: r.node.id, hasChildren: r.hasChildren, expanded: r.expanded }))).toEqual([
      { id: "empty-parent", hasChildren: false, expanded: false },
      { id: "leaf", hasChildren: false, expanded: false },
    ]);
  });
});

describe("TreeState", () => {
  it("toggles expandable nodes and ignores leaf or unknown ids", () => {
    const state = new TreeState(roots);
    expect(state.toggle("b")).toBe(false);
    expect(state.toggle("missing")).toBe(false);
    expect(state.visibleRows().map((r) => r.node.id)).toEqual(["a", "b"]);

    expect(state.toggle("a")).toBe(true);
    expect(state.visibleRows().map((r) => r.node.id)).toEqual(["a", "a1", "a2", "b"]);

    expect(state.toggle("a")).toBe(true);
    expect(state.visibleRows().map((r) => r.node.id)).toEqual(["a", "b"]);
  });

  it("reports whether expandAll and collapseAll changed state", () => {
    const state = new TreeState(roots);
    expect(state.collapseAll()).toBe(false);

    expect(state.expandAll()).toBe(true);
    expect(state.expandAll()).toBe(false);
    expect(state.visibleRows().map((r) => r.node.id)).toEqual(["a", "a1", "a2", "a2x", "b"]);

    expect(state.collapseAll()).toBe(true);
    expect(state.collapseAll()).toBe(false);
    expect(state.visibleRows().map((r) => r.node.id)).toEqual(["a", "b"]);
  });
});
