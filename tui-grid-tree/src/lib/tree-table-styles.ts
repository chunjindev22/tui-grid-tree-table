export const TREE_TABLE_STYLES: string = /* css */ `
:host {
  display: block;
}

.tui-tree-table {
  --tui-tree-branch-y: calc(
    var(--tui-tree-cell-pad-y, 10px) + var(--tui-tree-row-line-height, 20px) / 2
  );
  box-sizing: border-box;
  font-family: var(--tui-tree-font-family, system-ui, "Segoe UI", Roboto, sans-serif);
  font-size: var(--tui-tree-font-size, 14px);
  line-height: var(--tui-tree-row-line-height, 20px);
  color: var(--tui-tree-text, #1f2933);
  background: var(--tui-tree-surface, #ffffff);
  border: 1px solid var(--tui-tree-border, #e3e8ef);
  border-radius: var(--tui-tree-radius, 10px);
  overflow: hidden;
  box-shadow: var(--tui-tree-shadow, 0 1px 2px rgba(16, 24, 40, 0.04));
}

.tui-tree-table *,
.tui-tree-table *::before,
.tui-tree-table *::after {
  box-sizing: border-box;
}

.tui-tree-table .tree-table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  margin: 0;
}

.tui-tree-table .tree-table th,
.tui-tree-table .tree-table td {
  padding: var(--tui-tree-cell-pad-y, 10px) 14px;
  text-align: left;
  vertical-align: top;
  line-height: var(--tui-tree-row-line-height, 20px);
  border-bottom: 1px solid var(--tui-tree-border, #e3e8ef);
}

.tui-tree-table .tree-table th {
  background: var(--tui-tree-header-bg, #f8fafc);
  color: var(--tui-tree-muted, #6b7785);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 1px solid var(--tui-tree-border, #e3e8ef);
}

.tui-tree-table .tree-table tbody tr:last-child td {
  border-bottom: none;
}

.tui-tree-table .tree-table tbody tr {
  transition: background-color 0.12s;
}

.tui-tree-table .tree-table tbody tr:hover {
  background: var(--tui-tree-hover, #eef5ff);
}

/* Parent rows read as group headers. */
.tui-tree-table .tree-table tbody tr[data-has-children="true"] td {
  font-weight: 600;
}

/* Text inside cells stays selectable so users can drag to highlight it. */
.tui-tree-table .tree-table td,
.tui-tree-table .cell-text {
  user-select: text;
  -webkit-user-select: text;
  cursor: text;
}

.tui-tree-table .tree-table td.tree-cell {
  position: relative;
  white-space: nowrap;
  padding-left: calc(
    var(--tui-tree-base-indent, 12px) + var(--tree-depth, 0) * var(--tui-tree-indent, 22px)
  );
}

.tui-tree-table .tree-table td.tree-cell .cell-text {
  display: inline-block;
  vertical-align: top;
}

.tui-tree-table .tree-table td:not(.tree-cell) .cell-text {
  white-space: pre-line;
}

.tui-tree-table .tree-guides {
  position: absolute;
  top: 0;
  right: 0;
  bottom: -1px;
  left: 0;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}

.tui-tree-table .tree-guide {
  position: absolute;
  left: calc(
    var(--tui-tree-base-indent, 12px) + var(--guide-level, 0) * var(--tui-tree-indent, 22px) +
      var(--tui-tree-indent, 22px) / 2 - var(--tui-tree-line-width, 2px) / 2
  );
  background: var(--tui-tree-line-color, #3b82f6);
}

.tui-tree-table .tree-guide--vertical {
  top: 0;
  bottom: 0;
  width: var(--tui-tree-line-width, 2px);
}

.tui-tree-table .tree-guide--vertical-up {
  top: 0;
  height: calc(var(--tui-tree-branch-y) + var(--tui-tree-line-width, 2px) / 2);
  width: var(--tui-tree-line-width, 2px);
}

.tui-tree-table .tree-guide--vertical-down {
  top: calc(var(--tui-tree-branch-y) - var(--tui-tree-line-width, 2px) / 2);
  bottom: 0;
  width: var(--tui-tree-line-width, 2px);
}

.tui-tree-table .tree-guide--horizontal {
  top: calc(var(--tui-tree-branch-y) - var(--tui-tree-line-width, 2px) / 2);
  height: var(--tui-tree-line-width, 2px);
  width: calc(var(--tui-tree-indent, 22px) / 2 + 2px);
}

.tui-tree-table .toggle {
  /* The toggle is a control, not text, so it is excluded from selection. */
  user-select: none;
  -webkit-user-select: none;
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-top: calc((var(--tui-tree-row-line-height, 20px) - 16px) / 2);
  margin-left: calc((var(--tui-tree-indent, 22px) - 16px) / 2);
  margin-right: calc((var(--tui-tree-indent, 22px) - 16px) / 2 + 6px);
  padding: 0;
  border: 1px solid var(--tui-tree-toggle-border, #3b82f6);
  border-radius: 3px;
  background: var(--tui-tree-surface, #ffffff);
  color: var(--tui-tree-accent, #2563eb);
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  vertical-align: top;
  transition: background-color 0.12s, border-color 0.12s, color 0.12s;
}

.tui-tree-table .toggle:focus-visible {
  outline: 2px solid var(--tui-tree-accent, #2563eb);
  outline-offset: 2px;
}

.tui-tree-table .toggle:not(.leaf):hover {
  border-color: var(--tui-tree-accent, #2563eb);
  background: var(--tui-tree-accent-soft, #dbeafe);
  color: var(--tui-tree-accent, #2563eb);
}

.tui-tree-table .toggle.leaf {
  display: inline-block;
  width: var(--tui-tree-indent, 22px);
  height: 16px;
  margin-top: calc((var(--tui-tree-row-line-height, 20px) - 16px) / 2);
  margin-left: 0;
  margin-right: 6px;
  border: none;
  background: transparent;
  vertical-align: top;
  cursor: default;
}
`.trim();
