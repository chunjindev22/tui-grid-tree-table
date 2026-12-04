import { describe, expect, it } from "vitest";
import { computeRowGuides } from "./tree-guides";
import { type TreeNode, collectExpandableIds, flattenVisibleRows } from "./tree-model";

describe("computeRowGuides", () => {
  it("returns an empty array for empty rows", () => {
    expect(computeRowGuides([])).toEqual([]);
  });

  it("omits stray root lines for a lone root while drawing L-connector for its child", () => {
    const singleRoot: TreeNode[] = [
      {
        id: "p",
        cells: {},
        children: [{ id: "c", cells: {} }],
      },
    ];

    const collapsed = computeRowGuides(flattenVisibleRows(singleRoot, new Set()));
    expect(collapsed).toEqual([
      {
        ancestorLines: [],
        hasLineAbove: false,
        hasLineBelow: false,
        hasHorizontalLine: false,
      },
    ]);

    const expanded = computeRowGuides(flattenVisibleRows(singleRoot, new Set(["p"])));
    expect(expanded).toEqual([
      {
        ancestorLines: [],
        hasLineAbove: false,
        hasLineBelow: false,
        hasHorizontalLine: false,
      },
      {
        ancestorLines: [false],
        hasLineAbove: true,
        hasLineBelow: false,
        hasHorizontalLine: true,
      },
    ]);
  });

  it("computes ancestor trunks and branch connectors across a multi-root, 3-level tree", () => {
    const multiRoots: TreeNode[] = [
      {
        id: "docs",
        cells: {},
        children: [
          { id: "docs-spec", cells: {} },
          {
            id: "docs-api",
            cells: {},
            children: [
              { id: "docs-api-auth", cells: {} },
              { id: "docs-api-users", cells: {} },
            ],
          },
        ],
      },
      {
        id: "src",
        cells: {},
        children: [{ id: "src-main", cells: {} }],
      },
      { id: "readme", cells: {} },
    ];

    const allExpanded = new Set(collectExpandableIds(multiRoots));
    const rows = flattenVisibleRows(multiRoots, allExpanded);
    const guides = computeRowGuides(rows);
    const byId = Object.fromEntries(rows.map((r, i) => [r.node.id, guides[i]]));

    expect(byId["docs"]).toEqual({
      ancestorLines: [],
      hasLineAbove: false,
      hasLineBelow: true,
      hasHorizontalLine: true,
    });
    expect(byId["docs-spec"]).toEqual({
      ancestorLines: [true],
      hasLineAbove: true,
      hasLineBelow: true,
      hasHorizontalLine: true,
    });
    expect(byId["docs-api"]).toEqual({
      ancestorLines: [true],
      hasLineAbove: true,
      hasLineBelow: false,
      hasHorizontalLine: true,
    });
    expect(byId["docs-api-auth"]).toEqual({
      ancestorLines: [true, false],
      hasLineAbove: true,
      hasLineBelow: true,
      hasHorizontalLine: true,
    });
    expect(byId["docs-api-users"]).toEqual({
      ancestorLines: [true, false],
      hasLineAbove: true,
      hasLineBelow: false,
      hasHorizontalLine: true,
    });
    expect(byId["src"]).toEqual({
      ancestorLines: [],
      hasLineAbove: true,
      hasLineBelow: true,
      hasHorizontalLine: true,
    });
    expect(byId["src-main"]).toEqual({
      ancestorLines: [true],
      hasLineAbove: true,
      hasLineBelow: false,
      hasHorizontalLine: true,
    });
    expect(byId["readme"]).toEqual({
      ancestorLines: [],
      hasLineAbove: true,
      hasLineBelow: false,
      hasHorizontalLine: true,
    });
  });
});
