import { beforeEach, describe, expect, it } from "vitest";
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
});
