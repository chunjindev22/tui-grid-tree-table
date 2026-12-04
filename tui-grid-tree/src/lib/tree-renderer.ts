import { type RowGuideMeta, computeRowGuides } from "./tree-guides";
import type { Column, VisibleRow } from "./tree-model";

const WRAPPER_CLASS = "tui-tree-table";
const TABLE_CLASS = "tree-table";
const TREE_CELL_CLASS = "tree-cell";
const TREE_GUIDES_CLASS = "tree-guides";
const TREE_GUIDE_CLASS = "tree-guide";
const TREE_GUIDE_VERTICAL_CLASS = "tree-guide--vertical";
const TREE_GUIDE_VERTICAL_UP_CLASS = "tree-guide--vertical-up";
const TREE_GUIDE_VERTICAL_DOWN_CLASS = "tree-guide--vertical-down";
const TREE_GUIDE_HORIZONTAL_CLASS = "tree-guide--horizontal";
const CELL_TEXT_CLASS = "cell-text";
const TOGGLE_CLASS = "toggle";
const LEAF_CLASS = "leaf";

const LABEL_EXPAND = "Mở rộng";
const LABEL_COLLAPSE = "Thu gọn";
const ICON_EXPANDED = "−";
const ICON_COLLAPSED = "+";

/**
 * Internal DOM renderer for TreeTable.
 * Uses textContent so data is never parsed as HTML, uses a single delegated click
 * listener without calling preventDefault so native drag text selection works,
 * and preserves keyboard focus across row re-renders in both Light DOM and Shadow DOM.
 */
export class TreeRenderer {
  private readonly doc: Document;
  private readonly tbody: HTMLTableSectionElement;

  constructor(
    container: HTMLElement,
    private readonly columns: readonly Column[],
    private readonly onToggle: (id: string) => void,
  ) {
    this.doc = container.ownerDocument;

    const wrapper = this.doc.createElement("div");
    wrapper.className = WRAPPER_CLASS;

    const table = this.doc.createElement("table");
    table.className = TABLE_CLASS;

    const thead = this.createHeader();
    this.tbody = this.doc.createElement("tbody");
    this.tbody.addEventListener("click", this.handleBodyClick);

    table.append(thead, this.tbody);
    wrapper.appendChild(table);
    container.appendChild(wrapper);
  }

  render(rows: readonly VisibleRow[]): void {
    const focusedRowId = this.getFocusedToggleRowId();
    const guides = computeRowGuides(rows);
    const fragment = this.doc.createDocumentFragment();

    for (let i = 0; i < rows.length; i += 1) {
      fragment.appendChild(this.createRow(rows[i], guides[i]));
    }

    this.tbody.replaceChildren(fragment);

    if (focusedRowId !== null) {
      this.restoreToggleFocus(focusedRowId);
    }
  }

  private readonly handleBodyClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const button = target.closest<HTMLButtonElement>(`button.${TOGGLE_CLASS}`);
    if (!button || !this.tbody.contains(button)) {
      return;
    }
    const rowId = button.closest<HTMLTableRowElement>("tr")?.dataset.id;
    if (rowId !== undefined) {
      this.onToggle(rowId);
    }
  };

  private createHeader(): HTMLTableSectionElement {
    const thead = this.doc.createElement("thead");
    const headRow = this.doc.createElement("tr");

    for (const column of this.columns) {
      const th = this.doc.createElement("th");
      th.scope = "col";
      th.textContent = column.title;
      headRow.appendChild(th);
    }

    thead.appendChild(headRow);
    return thead;
  }

  private createRow(row: VisibleRow, guide: RowGuideMeta): HTMLTableRowElement {
    const tr = this.doc.createElement("tr");
    tr.dataset.id = row.node.id;
    tr.dataset.depth = String(row.depth);
    tr.dataset.hasChildren = String(row.hasChildren);
    if (row.hasChildren) {
      tr.dataset.expanded = String(row.expanded);
    }

    for (const column of this.columns) {
      const td = this.doc.createElement("td");
      if (column.tree) {
        td.className = TREE_CELL_CLASS;
        td.style.setProperty("--tree-depth", String(row.depth));
        td.appendChild(this.createGuides(row.depth, guide));
        td.appendChild(this.createToggle(row));
      }

      const text = this.doc.createElement("span");
      text.className = CELL_TEXT_CLASS;
      text.textContent = row.node.cells[column.key] ?? "";
      td.appendChild(text);
      tr.appendChild(td);
    }

    return tr;
  }

  private createGuides(depth: number, guide: RowGuideMeta): HTMLSpanElement {
    const guides = this.doc.createElement("span");
    guides.className = TREE_GUIDES_CLASS;
    guides.setAttribute("aria-hidden", "true");

    for (let level = 0; level < depth; level += 1) {
      if (guide.ancestorLines[level]) {
        guides.appendChild(this.createGuideSegment(TREE_GUIDE_VERTICAL_CLASS, level));
      }
    }

    if (guide.hasLineAbove && guide.hasLineBelow) {
      guides.appendChild(this.createGuideSegment(TREE_GUIDE_VERTICAL_CLASS, depth));
    } else if (guide.hasLineAbove) {
      guides.appendChild(this.createGuideSegment(TREE_GUIDE_VERTICAL_UP_CLASS, depth));
    } else if (guide.hasLineBelow) {
      guides.appendChild(this.createGuideSegment(TREE_GUIDE_VERTICAL_DOWN_CLASS, depth));
    }

    if (guide.hasHorizontalLine) {
      guides.appendChild(this.createGuideSegment(TREE_GUIDE_HORIZONTAL_CLASS, depth));
    }

    return guides;
  }

  private createGuideSegment(modifierClass: string, level: number): HTMLSpanElement {
    const segment = this.doc.createElement("span");
    segment.className = `${TREE_GUIDE_CLASS} ${modifierClass}`;
    segment.style.setProperty("--guide-level", String(level));
    return segment;
  }

  private createToggle(row: VisibleRow): HTMLElement {
    if (!row.hasChildren) {
      const spacer = this.doc.createElement("span");
      spacer.className = `${TOGGLE_CLASS} ${LEAF_CLASS}`;
      spacer.setAttribute("aria-hidden", "true");
      return spacer;
    }

    const button = this.doc.createElement("button");
    button.type = "button";
    button.className = TOGGLE_CLASS;
    button.setAttribute("aria-expanded", String(row.expanded));
    button.setAttribute("aria-label", row.expanded ? LABEL_COLLAPSE : LABEL_EXPAND);
    button.textContent = row.expanded ? ICON_EXPANDED : ICON_COLLAPSED;
    return button;
  }

  private getFocusedToggleRowId(): string | null {
    const root = this.tbody.getRootNode();
    const activeElement =
      root instanceof Document || (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot)
        ? root.activeElement
        : null;

    if (
      !(activeElement instanceof HTMLButtonElement) ||
      !activeElement.classList.contains(TOGGLE_CLASS) ||
      !this.tbody.contains(activeElement)
    ) {
      return null;
    }

    return activeElement.closest<HTMLTableRowElement>("tr")?.dataset.id ?? null;
  }

  private restoreToggleFocus(rowId: string): void {
    for (const tr of Array.from(this.tbody.rows)) {
      if (tr.dataset.id === rowId) {
        const button = tr.querySelector<HTMLButtonElement>(`button.${TOGGLE_CLASS}`);
        button?.focus({ preventScroll: true });
        return;
      }
    }
  }
}
