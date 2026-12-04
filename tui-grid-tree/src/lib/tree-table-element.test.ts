import { beforeEach, describe, expect, it } from "vitest";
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

  it("auto-links an external tui-grid-tree.css stylesheet into ShadowRoot without injecting styles into document.head", () => {
    const pageLink = document.createElement("link");
    pageLink.rel = "stylesheet";
    pageLink.href = "../dist/lib/tui-grid-tree.css";
    document.head.appendChild(pageLink);

    const el = document.createElement(TREE_TABLE_TAG_NAME) as TreeTableElement;
    document.body.appendChild(el);
    el.columns = columns;
    el.roots = roots;

    expect(el.shadowRoot).not.toBeNull();
    const shadowLink = el.shadowRoot!.querySelector<HTMLLinkElement>('link[rel="stylesheet"]');
    expect(shadowLink).not.toBeNull();
    expect(shadowLink!.getAttribute("href")).toBe("../dist/lib/tui-grid-tree.css");
    expect(document.head.querySelectorAll("style")).toHaveLength(0);
    expect(getRowIds(el)).toEqual(["p"]);
  });

  it("supports an explicit stylesheet attribute and property on the custom element", () => {
    const el = document.createElement(TREE_TABLE_TAG_NAME) as TreeTableElement;
    el.setAttribute("stylesheet", "./assets/custom-tree.css");
    document.body.appendChild(el);

    const firstLink = el.shadowRoot!.querySelector<HTMLLinkElement>('link[rel="stylesheet"]');
    expect(firstLink?.getAttribute("href")).toBe("./assets/custom-tree.css");

    el.stylesheet = "./assets/v2-tree.css";
    const updatedLinks = el.shadowRoot!.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]');
    expect(updatedLinks).toHaveLength(1);
    expect(updatedLinks[0].getAttribute("href")).toBe("./assets/v2-tree.css");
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
