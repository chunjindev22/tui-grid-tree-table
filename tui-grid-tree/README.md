# tui-grid-tree

Thư viện tree table thuần TypeScript (0 runtime dependencies), **tách rời hoàn toàn file CSS và JS** để dễ tái sử dụng cho static web app và JS/TS module, có đường kẻ nhánh tree màu nổi, hỗ trợ ghi chú nhiều dòng căn trên-trái, giữ nguyên chọn chữ tự nhiên bằng chuột, và hỗ trợ cả Light DOM (`TreeTable`) lẫn Shadow DOM Web Component (`<tui-tree-table>`).

## Build

```bash
npm run build      # Build cả static demo (dist/) và thư viện (dist/lib/)
npm run build:lib  # Chỉ build thư viện (CSS + ESM, CJS, IIFE + .d.ts) vào dist/lib/
npm run dev        # Chạy dev server
npm run preview    # Xem trước bản static build trong dist/
npm test           # Chạy unit tests
```

Sau khi chạy `npm run build`, thư mục `dist/lib/` gồm các file tách rời sẵn sàng tái sử dụng:

- `tui-grid-tree.css` — stylesheet thuần, tách riêng khỏi JS (dùng `<link rel="stylesheet">` hoặc `import "tui-grid-tree/styles.css"`).
- `tui-grid-tree.iife.js` — JS thuần cho static web app dùng thẻ `<script src="...">` (gắn `window.TuiGridTree`, chạy được cả `file://`).
- `tui-grid-tree.js` — ES Module JS thuần cho bundler hoặc `<script type="module">`.
- `tui-grid-tree.cjs` — CommonJS cho `require(...)`.
- `index.d.ts` — TypeScript type declarations.

---

## 1. Tái sử dụng cho Static Web App bằng `<link>` + `<script>` (chạy được cả `file://`)

Copy 2 file `dist/lib/tui-grid-tree.css` và `dist/lib/tui-grid-tree.iife.js` vào dự án static của bạn:

```html
<link rel="stylesheet" href="./tui-grid-tree.css" />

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
- [examples/static-demo.html](./examples/static-demo.html) — trang demo static đầy đủ tách rời HTML / CSS ([static-demo.css](./examples/static-demo.css)) / Data ([static-demo-data.js](./examples/static-demo-data.js)) / App JS ([static-demo.js](./examples/static-demo.js)) với 70 dòng, 5 cấp lồng nhau, ghi chú 3 dòng, chuyển đổi trực tiếp giữa Light DOM và Web Component `<tui-tree-table>`.
- [examples/static-script.html](./examples/static-script.html) — ví dụ tối giản dùng `<link>` + `<script>`.

---

## 2. Dùng cho Static Site bằng ES Module (`<script type="module">`)

Copy 2 file `dist/lib/tui-grid-tree.css` và `dist/lib/tui-grid-tree.js` lên static host:

```html
<link rel="stylesheet" href="./tui-grid-tree.css" />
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
import "tui-grid-tree/styles.css";
import { TreeTable, defineTreeTableElement, type Column, type TreeNode } from "tui-grid-tree";

const table = new TreeTable(container, columns, roots);
table.expandAll();
```

**CommonJS:**

```js
const { TreeTable, defineTreeTableElement } = require("tui-grid-tree");
```

---

## 4. Dùng dạng Web Component (`<tui-tree-table>` — Shadow DOM)

`<tui-tree-table>` tự động nhận `<link rel="stylesheet" href="...tui-grid-tree.css">` đã gắn trong trang, hoặc bạn có thể chỉ định đường dẫn CSS tường minh qua thuộc tính `stylesheet`:

```html
<tui-tree-table id="tree" stylesheet="./tui-grid-tree.css"></tui-tree-table>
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

Có thể ghi đè trực tiếp trong file CSS của ứng dụng:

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
