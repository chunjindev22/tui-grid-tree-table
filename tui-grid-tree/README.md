# tui-grid-tree

Thư viện tree table thuần TypeScript (0 runtime dependencies), tự đóng gói CSS (không cần import file `.css` riêng), có đường kẻ nhánh tree, giữ nguyên chọn chữ tự nhiên bằng chuột, và hỗ trợ cả Light DOM (`TreeTable`) lẫn Shadow DOM Web Component (`<tui-tree-table>`).

## Build

```bash
npm run build      # Build cả static demo (dist/) và thư viện (dist/lib/)
npm run build:lib  # Chỉ build thư viện (ESM, CJS, IIFE + .d.ts) vào dist/lib/
npm run dev        # Chạy dev server
npm run preview    # Xem trước bản static build trong dist/
npm test           # Chạy unit tests
```

Sau khi chạy `npm run build`, thư mục `dist/lib/` gồm:

- `tui-grid-tree.iife.js` — file đơn cho static site dùng thẻ `<script src="...">` (gắn biến toàn cục `window.TuiGridTree`, chạy được cả khi mở trực tiếp `file://`).
- `tui-grid-tree.js` — ES Module cho bundler (Vite, Webpack, Rollup, esbuild) hoặc static site dùng `<script type="module">`.
- `tui-grid-tree.cjs` — CommonJS cho `require(...)`.
- `index.d.ts` — TypeScript type declarations.

---

## 1. Dùng cho Static Site bằng `<script>` (không cần bundler, chạy được cả `file://`)

Copy file `dist/lib/tui-grid-tree.iife.js` vào static site của bạn:

```html
<div id="app"></div>
<script src="./tui-grid-tree.iife.js"></script>
<script>
  const columns = [
    { key: "name", title: "Tên", tree: true },
    { key: "note", title: "Ghi chú" },
  ];

  const roots = [
    {
      id: "docs",
      cells: { name: "Tài liệu", note: "Dòng 1\nDòng 2\nDòng 3" },
      children: [{ id: "spec", cells: { name: "Đặc tả.md", note: "Bản nháp" } }],
    },
  ];

  const table = new TuiGridTree.TreeTable(document.getElementById("app"), columns, roots);
  table.expandAll();
</script>
```

Xem ví dụ hoàn chỉnh:
- [examples/static-demo.html](./examples/static-demo.html) — trang demo static đầy đủ (70 dòng, 5 cấp lồng nhau, ghi chú 3 dòng, chuyển đổi trực tiếp giữa Light DOM và Web Component `<tui-tree-table>`).
- [examples/static-script.html](./examples/static-script.html) — ví dụ tối giản dùng thẻ `<script>`.

---

## 2. Dùng cho Static Site bằng ES Module (`<script type="module">`)

Copy file `dist/lib/tui-grid-tree.js` lên static host (GitHub Pages, Netlify, Cloudflare Pages, Nginx, S3...):

```html
<div id="app"></div>
<script type="module">
  import { TreeTable } from "./tui-grid-tree.js";

  const table = new TreeTable(document.getElementById("app"), columns, roots);
  table.expandAll();
</script>
```

Xem ví dụ hoàn chỉnh: [examples/static-module.html](./examples/static-module.html).

---

## 3. Dùng như JS / TS Module (Vite, Webpack, Rollup, Node)

**ESM:**

```ts
import { TreeTable, defineTreeTableElement, type Column, type TreeNode } from "tui-grid-tree";

const table = new TreeTable(container, columns, roots);
table.expandAll();
```

**CommonJS:**

```js
const { TreeTable, defineTreeTableElement } = require("tui-grid-tree");
```

---

## 4. Dùng dạng Web Component (`<tui-tree-table>` — cô lập CSS bằng Shadow DOM)

```html
<tui-tree-table id="tree"></tui-tree-table>
<script type="module">
  import { defineTreeTableElement } from "./tui-grid-tree.js";

  defineTreeTableElement();
  const el = document.getElementById("tree");
  el.columns = columns;
  el.roots = roots;
  el.expandAll();
</script>
```

## 5. Tùy biến giao diện bằng CSS Custom Properties

Có thể ghi đè trực tiếp trên container hoặc thẻ `<tui-tree-table>`:

```css
tui-tree-table,
.tui-tree-table {
  --tui-tree-surface: #ffffff;
  --tui-tree-text: #1f2933;
  --tui-tree-border: #e3e8ef;
  --tui-tree-header-bg: #f8fafc;
  --tui-tree-hover: #eef5ff;
  --tui-tree-accent: #2563eb;
  --tui-tree-line-color: #3b82f6;
  --tui-tree-line-width: 2px;
  --tui-tree-indent: 22px;
}
```
