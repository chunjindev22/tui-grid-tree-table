import { beforeEach, describe, expect, it } from "vitest";
import { STYLE_MARKER_ATTR, TREE_TABLE_STYLES } from "./style-injector";
import type { Column, TreeNode } from "./tree-model";
import {
  TREE_TABLE_TAG_NAME,
  TreeTableElement,
  defineTreeTableElement,
} from "./tree-table-element";

const columns: Column[] = [
  { key: "name", title: "Tên", tree: true },
  { key: "note", title: "Ghi chú" },
];

const roots: TreeNode[] = [
  {
    id: "p",
    cells: { name: "<img src=x onerror=alert(1)>", note: "ghi chú cha" },
    children: [{ id: "c", cells: { name: "Con", note: "ghi chú con" } }],
  },
];

describe("TreeTableElement", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.body.innerHTML = "";
    defineTreeTableElement();
  });

  const getRowIds = (el: TreeTableElement) =>
    Array.from(el.shadowRoot!.querySelectorAll("tbody tr")).map((tr) => (tr as HTMLElement).dataset.id);

  it("registers the custom element idempotently", () => {
    expect(customElements.get(TREE_TABLE_TAG_NAME)).toBe(TreeTableElement);
    expect(() => defineTreeTableElement()).not.toThrow();
    expect(customElements.get(TREE_TABLE_TAG_NAME)).toBe(TreeTableElement);
  });

  it("renders inside an open ShadowRoot with isolated styles that do not leak into document.head", () => {
    const el = document.createElement(TREE_TABLE_TAG_NAME) as TreeTableElement;
    document.body.appendChild(el);
    el.columns = columns;
    el.roots = roots;

    expect(el.shadowRoot).not.toBeNull();
    const shadowStyles = el.shadowRoot!.querySelectorAll(`style[${STYLE_MARKER_ATTR}]`);
    expect(shadowStyles).toHaveLength(1);
    expect(shadowStyles[0].textContent).toBe(TREE_TABLE_STYLES);
    expect(shadowStyles[0].textContent).toContain(".tui-tree-table");
    expect(document.head.querySelector(`style[${STYLE_MARKER_ATTR}]`)).toBeNull();
    expect(getRowIds(el)).toEqual(["p"]);
  });

  it("toggles rows via Shadow DOM clicks and preserves shadowRoot.activeElement focus", () => {
    const el = document.createElement(TREE_TABLE_TAG_NAME) as TreeTableElement;
    document.body.appendChild(el);
    el.columns = columns;
    el.roots = roots;

    const toggleBefore = el.shadowRoot!.querySelector<HTMLButtonElement>("button.toggle")!;
    toggleBefore.focus();
    expect(el.shadowRoot!.activeElement).toBe(toggleBefore);

    toggleBefore.click();
    expect(getRowIds(el)).toEqual(["p", "c"]);

    const toggleAfter = el.shadowRoot!.querySelector<HTMLButtonElement>("button.toggle")!;
    expect(toggleAfter).not.toBe(toggleBefore);
    expect(el.shadowRoot!.activeElement).toBe(toggleAfter);
  });

  it("supports expandAll, collapseAll, toggle, visibleRows, updates, and plain-text escaping", () => {
    const el = document.createElement(TREE_TABLE_TAG_NAME) as TreeTableElement;
    document.body.appendChild(el);
    expect(el.visibleRows()).toEqual([]);

    el.columns = columns;
    el.roots = roots;

    const firstCellText = el.shadowRoot!.querySelector(".cell-text")!;
    expect(firstCellText.textContent).toBe("<img src=x onerror=alert(1)>");
    expect(firstCellText.querySelector("img")).toBeNull();

    el.expandAll();
    expect(getRowIds(el)).toEqual(["p", "c"]);
    expect(el.visibleRows().map((r) => r.node.id)).toEqual(["p", "c"]);

    el.toggle("p");
    expect(getRowIds(el)).toEqual(["p"]);

    el.collapseAll();
    expect(getRowIds(el)).toEqual(["p"]);

    el.roots = [{ id: "fresh", cells: { name: "Mới", note: "Dữ liệu mới" } }];
    expect(getRowIds(el)).toEqual(["fresh"]);

    el.columns = [];
    expect(el.visibleRows()).toEqual([]);
    expect(el.shadowRoot!.querySelector("table")).toBeNull();
  });
});
