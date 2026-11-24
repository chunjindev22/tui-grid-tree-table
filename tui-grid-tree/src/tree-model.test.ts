import { describe, expect, it } from "vitest";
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
});
