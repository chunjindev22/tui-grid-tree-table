import "./lib/tui-grid-tree.css";
import "./styles.css";
import { demoColumns, demoRoots } from "./demo/sample-data";
import type { TreeNode } from "./tree-model";
import { TreeTable } from "./tree-table";

function createControlButton(label: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function measureTree(nodes: readonly TreeNode[], depth = 1): { total: number; maxDepth: number } {
  let total = 0;
  let maxDepth = nodes.length > 0 ? depth : 0;
  for (const node of nodes) {
    total += 1;
    if (node.children?.length) {
      const sub = measureTree(node.children, depth + 1);
      total += sub.total;
      if (sub.maxDepth > maxDepth) {
        maxDepth = sub.maxDepth;
      }
    }
  }
  return { total, maxDepth };
}

const container = document.getElementById("app");
if (!container) {
  throw new Error("Missing #app element");
}

const table = new TreeTable(container, demoColumns, demoRoots);
table.expandAll();

const { total, maxDepth } = measureTree(demoRoots);
const stats = document.createElement("span");
stats.className = "stats";

const updateStats = (): void => {
  stats.textContent = `Đang hiển thị ${table.visibleRows().length} / ${total} dòng • ${maxDepth} cấp`;
};
updateStats();

container.addEventListener("click", () => updateStats());

const controls = document.createElement("div");
controls.className = "controls";
controls.append(
  createControlButton("Mở tất cả", () => {
    table.expandAll();
    updateStats();
  }),
  createControlButton("Thu gọn tất cả", () => {
    table.collapseAll();
    updateStats();
  }),
  stats,
);
container.before(controls);
