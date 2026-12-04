(() => {
  const { columns, roots } = window.DEMO_TREE_DATA;

  function measureTree(nodes, depth = 1) {
    let total = 0;
    let maxDepth = nodes.length > 0 ? depth : 0;
    for (const node of nodes) {
      total += 1;
      if (node.children && node.children.length > 0) {
        const sub = measureTree(node.children, depth + 1);
        total += sub.total;
        if (sub.maxDepth > maxDepth) {
          maxDepth = sub.maxDepth;
        }
      }
    }
    return { total, maxDepth };
  }

  const { total, maxDepth } = measureTree(roots);
  const host = document.getElementById("demo-host");
  const statsEl = document.getElementById("stats");
  const btnLight = document.getElementById("mode-light");
  const btnShadow = document.getElementById("mode-shadow");

  window.TuiGridTree.defineTreeTableElement();

  let activeInstance = null;

  function updateStats() {
    const visibleCount = activeInstance ? activeInstance.visibleRows().length : 0;
    statsEl.textContent = `Đang hiển thị ${visibleCount} / ${total} dòng • ${maxDepth} cấp`;
  }

  function mountMode(mode) {
    host.replaceChildren();
    btnLight.setAttribute("aria-pressed", String(mode === "light"));
    btnShadow.setAttribute("aria-pressed", String(mode === "shadow"));

    if (mode === "shadow") {
      const el = document.createElement(window.TuiGridTree.TREE_TABLE_TAG_NAME);
      host.appendChild(el);
      el.columns = columns;
      el.roots = roots;
      el.expandAll();
      el.shadowRoot.addEventListener("click", () => queueMicrotask(updateStats));
      activeInstance = el;
    } else {
      const table = new window.TuiGridTree.TreeTable(host, columns, roots);
      table.expandAll();
      activeInstance = table;
    }

    updateStats();
  }

  host.addEventListener("click", () => queueMicrotask(updateStats));

  document.getElementById("btn-expand-all").addEventListener("click", () => {
    activeInstance?.expandAll();
    updateStats();
  });

  document.getElementById("btn-collapse-all").addEventListener("click", () => {
    activeInstance?.collapseAll();
    updateStats();
  });

  btnLight.addEventListener("click", () => mountMode("light"));
  btnShadow.addEventListener("click", () => mountMode("shadow"));

  mountMode("light");
})();
