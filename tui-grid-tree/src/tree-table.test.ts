import { beforeEach, describe, expect, it } from "vitest";
import { STYLE_MARKER_ATTR, TREE_TABLE_STYLES } from "./lib/style-injector";
import type { Column, TreeNode } from "./tree-model";
import { TreeTable } from "./tree-table";

const columns: Column[] = [
  { key: "name", title: "Tên", tree: true },
  { key: "note", title: "Ghi chú" },
];

const roots: TreeNode[] = [
  {
    id: "p",
    cells: { name: "<b>Cha</b>", note: "ghi chú cha" },
    children: [{ id: "c", cells: { name: "Con", note: "ghi chú con" } }],
  },
];

describe("TreeTable", () => {
  let container: HTMLElement;

  beforeEach(() => {
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  const rowIds = () =>
    Array.from(container.querySelectorAll("tbody tr")).map((tr) => (tr as HTMLElement).dataset.id);

  it("renders collapsed rows and toggles children on click", () => {
    new TreeTable(container, columns, roots);
    expect(rowIds()).toEqual(["p"]);

    container.querySelector<HTMLButtonElement>("button.toggle")!.click();
    expect(rowIds()).toEqual(["p", "c"]);

    container.querySelector<HTMLButtonElement>("button.toggle")!.click();
    expect(rowIds()).toEqual(["p"]);
  });

  it("inserts cell text as plain text, not HTML", () => {
    new TreeTable(container, columns, roots);
    const cellText = container.querySelector(".cell-text")!;
    expect(cellText.textContent).toBe("<b>Cha</b>");
    expect(cellText.querySelector("b")).toBeNull();
  });

  it("expands and collapses all rows from the table API", () => {
    const table = new TreeTable(container, columns, roots);
    table.expandAll();
    expect(rowIds()).toEqual(["p", "c"]);
    table.collapseAll();
    expect(rowIds()).toEqual(["p"]);
  });

  it("injects isolated styles once into document.head and re-injects if removed", () => {
    document.head.innerHTML = "";
    const secondContainer = document.createElement("div");
    document.body.appendChild(secondContainer);

    new TreeTable(container, columns, roots);
    new TreeTable(secondContainer, columns, roots);

    const styleTags = document.head.querySelectorAll(`style[${STYLE_MARKER_ATTR}]`);
    expect(styleTags).toHaveLength(1);
    expect(styleTags[0].textContent).toBe(TREE_TABLE_STYLES);
    expect(styleTags[0].textContent).toContain(".tui-tree-table");

    styleTags[0].remove();
    new TreeTable(secondContainer, columns, roots);
    expect(document.head.querySelectorAll(`style[${STYLE_MARKER_ATTR}]`)).toHaveLength(1);
  });

  it("renders accessible toggles for parent rows and decorative spacers for leaves", () => {
    const table = new TreeTable(container, columns, roots);
    const parentRow = container.querySelector<HTMLTableRowElement>('tbody tr[data-id="p"]')!;
    const toggleBtn = parentRow.querySelector<HTMLButtonElement>("button.toggle")!;

    expect(parentRow.dataset.hasChildren).toBe("true");
    expect(parentRow.dataset.expanded).toBe("false");
    expect(toggleBtn.getAttribute("aria-expanded")).toBe("false");
    expect(toggleBtn.getAttribute("aria-label")).toBe("Mở rộng");

    table.expandAll();

    const expandedParent = container.querySelector<HTMLTableRowElement>('tbody tr[data-id="p"]')!;
    const expandedBtn = expandedParent.querySelector<HTMLButtonElement>("button.toggle")!;
    expect(expandedParent.dataset.expanded).toBe("true");
    expect(expandedBtn.getAttribute("aria-expanded")).toBe("true");
    expect(expandedBtn.getAttribute("aria-label")).toBe("Thu gọn");

    const leafRow = container.querySelector<HTMLTableRowElement>('tbody tr[data-id="c"]')!;
    expect(leafRow.dataset.hasChildren).toBe("false");
    expect(leafRow.dataset.expanded).toBeUndefined();
    expect(leafRow.querySelector("button.toggle")).toBeNull();
    const leafSpacer = leafRow.querySelector<HTMLSpanElement>("span.toggle.leaf")!;
    expect(leafSpacer).not.toBeNull();
    expect(leafSpacer.getAttribute("aria-hidden")).toBe("true");
  });

  it("preserves keyboard focus on the toggled row button across re-renders, including special-char ids", () => {
    const specialRoots: TreeNode[] = [
      {
        id: 'p"1',
        cells: { name: "Parent", note: "note" },
        children: [{ id: "c1", cells: { name: "Child", note: "child" } }],
      },
    ];
    new TreeTable(container, columns, specialRoots);

    const toggleBefore = container.querySelector<HTMLButtonElement>("button.toggle")!;
    toggleBefore.focus();
    expect(document.activeElement).toBe(toggleBefore);

    toggleBefore.click();

    const toggleAfter = container.querySelector<HTMLButtonElement>("button.toggle")!;
    expect(toggleAfter).not.toBe(toggleBefore);
    expect(document.activeElement).toBe(toggleAfter);
    expect(toggleAfter.getAttribute("aria-expanded")).toBe("true");
  });

  it("applies tree-cell class and --tree-depth to a non-first tree column only", () => {
    const reorderedColumns: Column[] = [
      { key: "note", title: "Ghi chú" },
      { key: "name", title: "Tên", tree: true },
    ];
    const table = new TreeTable(container, reorderedColumns, roots);
    table.expandAll();

    const childRow = container.querySelector<HTMLTableRowElement>('tbody tr[data-id="c"]')!;
    const cells = childRow.querySelectorAll("td");
    expect(cells[0].classList.contains("tree-cell")).toBe(false);
    expect(cells[0].style.getPropertyValue("--tree-depth")).toBe("");
    expect(cells[1].classList.contains("tree-cell")).toBe(true);
    expect(cells[1].style.getPropertyValue("--tree-depth")).toBe("1");
  });

  it("treats toggle on leaf or unknown ids as a no-op", () => {
    const table = new TreeTable(container, columns, roots);
    const initialRow = container.querySelector("tbody tr");

    table.toggle("c");
    table.toggle("does-not-exist");

    expect(container.querySelector("tbody tr")).toBe(initialRow);
    expect(rowIds()).toEqual(["p"]);
  });

  it("renders header titles as plain text and missing cell keys as empty strings", () => {
    const htmlColumns: Column[] = [
      { key: "name", title: "<em>Tên</em>", tree: true },
      { key: "missing", title: "Thiếu" },
    ];
    new TreeTable(container, htmlColumns, [{ id: "only", cells: { name: "Một" } }]);

    const firstHeader = container.querySelector("thead th")!;
    expect(firstHeader.textContent).toBe("<em>Tên</em>");
    expect(firstHeader.querySelector("em")).toBeNull();

    const cellTexts = Array.from(container.querySelectorAll(".cell-text")).map((el) => el.textContent);
    expect(cellTexts).toEqual(["Một", ""]);
  });

  it("renders tree guide line segments and +/− toggle symbols across multi-root hierarchy", () => {
    const multiRoots: TreeNode[] = [
      {
        id: "r1",
        cells: { name: "Root 1", note: "" },
        children: [
          { id: "r1a", cells: { name: "Child 1A", note: "" } },
          {
            id: "r1b",
            cells: { name: "Child 1B", note: "" },
            children: [{ id: "r1b1", cells: { name: "Grandchild", note: "" } }],
          },
        ],
      },
      { id: "r2", cells: { name: "Root 2", note: "" } },
    ];

    const table = new TreeTable(container, columns, multiRoots);

    const r1ToggleCollapsed = container.querySelector<HTMLButtonElement>(
      'tr[data-id="r1"] button.toggle',
    )!;
    expect(r1ToggleCollapsed.textContent).toBe("+");

    table.expandAll();

    const r1ToggleExpanded = container.querySelector<HTMLButtonElement>(
      'tr[data-id="r1"] button.toggle',
    )!;
    expect(r1ToggleExpanded.textContent).toBe("−");

    const describeGuides = (id: string) => {
      const guides = container.querySelector<HTMLElement>(`tr[data-id="${id}"] .tree-guides`)!;
      expect(guides.getAttribute("aria-hidden")).toBe("true");
      return Array.from(guides.querySelectorAll<HTMLElement>(".tree-guide")).map((seg) => ({
        level: seg.style.getPropertyValue("--guide-level"),
        type: Array.from(seg.classList).find((cls) => cls.startsWith("tree-guide--")),
      }));
    };

    expect(describeGuides("r1")).toEqual([
      { level: "0", type: "tree-guide--vertical-down" },
      { level: "0", type: "tree-guide--horizontal" },
    ]);
    expect(describeGuides("r1a")).toEqual([
      { level: "0", type: "tree-guide--vertical" },
      { level: "1", type: "tree-guide--vertical" },
      { level: "1", type: "tree-guide--horizontal" },
    ]);
    expect(describeGuides("r1b")).toEqual([
      { level: "0", type: "tree-guide--vertical" },
      { level: "1", type: "tree-guide--vertical-up" },
      { level: "1", type: "tree-guide--horizontal" },
    ]);
    expect(describeGuides("r1b1")).toEqual([
      { level: "0", type: "tree-guide--vertical" },
      { level: "2", type: "tree-guide--vertical-up" },
      { level: "2", type: "tree-guide--horizontal" },
    ]);
    expect(describeGuides("r2")).toEqual([
      { level: "0", type: "tree-guide--vertical-up" },
      { level: "0", type: "tree-guide--horizontal" },
    ]);
  });

  it("preserves multi-line cell text verbatim without injecting HTML line breaks", () => {
    const multiLineNote = "Dòng 1\nDòng 2\nDòng 3";
    new TreeTable(container, columns, [
      { id: "m1", cells: { name: "Mục nhiều dòng", note: multiLineNote } },
    ]);

    const noteCell = container.querySelectorAll("tbody tr td")[1];
    const noteText = noteCell.querySelector(".cell-text")!;
    expect(noteText.textContent).toBe(multiLineNote);
    expect(noteCell.querySelector("br")).toBeNull();
    expect(TREE_TABLE_STYLES).toContain("white-space: pre-line;");
    expect(TREE_TABLE_STYLES).toContain("vertical-align: top;");
    expect(TREE_TABLE_STYLES).toContain("text-align: left;");
    expect(TREE_TABLE_STYLES).toContain("--tui-tree-branch-y");
  });
});
