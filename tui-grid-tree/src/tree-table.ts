import {
  type Column,
  type TreeNode,
  type VisibleRow,
  collectExpandableIds,
  flattenVisibleRows,
} from "./tree-model";

const INDENT_PX = 20;

/**
 * Renders a tree table into `container`.
 * Cell text is set with textContent, so data is never parsed as HTML.
 * Cells are plain DOM text nodes, so the browser's native drag selection
 * highlights text inside a cell. Mouse handlers do not call preventDefault
 * on cell content.
 */
export class TreeTable {
  private readonly expandedIds = new Set<string>();
  private readonly tbody: HTMLTableSectionElement;

  constructor(
    private readonly container: HTMLElement,
    private readonly columns: Column[],
    private readonly roots: TreeNode[],
  ) {
    const table = document.createElement("table");
    table.className = "tree-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    for (const column of columns) {
      const th = document.createElement("th");
      th.textContent = column.title;
      headRow.appendChild(th);
    }
    thead.appendChild(headRow);

    this.tbody = document.createElement("tbody");
    table.append(thead, this.tbody);
    this.container.appendChild(table);

    this.render();
  }

  expandAll(): void {
    for (const id of collectExpandableIds(this.roots)) {
      this.expandedIds.add(id);
    }
    this.render();
  }

  collapseAll(): void {
    this.expandedIds.clear();
    this.render();
  }

  toggle(id: string): void {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
    this.render();
  }

  /** Visible rows for the current expansion state. */
  visibleRows(): VisibleRow[] {
    return flattenVisibleRows(this.roots, this.expandedIds);
  }

  private render(): void {
    this.tbody.replaceChildren(
      ...this.visibleRows().map((row) => this.createRow(row)),
    );
  }

  private createRow(row: VisibleRow): HTMLTableRowElement {
    const tr = document.createElement("tr");
    tr.dataset.id = row.node.id;

    for (const column of this.columns) {
      const td = document.createElement("td");
      if (column.tree) {
        td.style.paddingLeft = `${row.depth * INDENT_PX + 8}px`;
        td.appendChild(this.createToggle(row));
      }
      const text = document.createElement("span");
      text.className = "cell-text";
      text.textContent = row.node.cells[column.key] ?? "";
      td.appendChild(text);
      tr.appendChild(td);
    }
    return tr;
  }

  private createToggle(row: VisibleRow): HTMLElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "toggle";
    button.setAttribute("aria-expanded", String(row.expanded));
    button.setAttribute("aria-label", row.expanded ? "Thu gọn" : "Mở rộng");

    if (!row.hasChildren) {
      button.classList.add("leaf");
      button.disabled = true;
      button.textContent = "";
      return button;
    }

    button.textContent = row.expanded ? "▾" : "▸";
    button.addEventListener("click", () => this.toggle(row.node.id));
    return button;
  }
}

