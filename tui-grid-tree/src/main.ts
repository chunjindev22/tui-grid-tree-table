import "./styles.css";
import type { Column, TreeNode } from "./tree-model";
import { TreeTable } from "./tree-table";

const columns: Column[] = [
  { key: "name", title: "Tên", tree: true },
  { key: "size", title: "Kích thước" },
  { key: "type", title: "Loại" },
  { key: "note", title: "Ghi chú" },
];

const roots: TreeNode[] = [
  {
    id: "docs",
    cells: { name: "Tài liệu", size: "—", type: "Thư mục", note: "Dự án chính" },
    children: [
      {
        id: "docs-spec",
        cells: { name: "Đặc tả yêu cầu.md", size: "12 KB", type: "Markdown", note: "Bản nháp v2" },
      },
      {
        id: "docs-api",
        cells: { name: "API", size: "—", type: "Thư mục", note: "Tài liệu endpoint" },
        children: [
          {
            id: "docs-api-auth",
            cells: { name: "auth.http", size: "3 KB", type: "HTTP", note: "POST /login: lỗi 401 khi sai mật khẩu" },
          },
          {
            id: "docs-api-users",
            cells: { name: "users.http", size: "5 KB", type: "HTTP", note: "CRUD người dùng" },
          },
        ],
      },
    ],
  },
  {
    id: "src",
    cells: { name: "Mã nguồn", size: "—", type: "Thư mục", note: "Thư mục gốc" },
    children: [
      {
        id: "src-main",
        cells: { name: "main.ts", size: "1 KB", type: "TypeScript", note: "Điểm vào ứng dụng" },
      },
      {
        id: "src-utils",
        cells: { name: "utils", size: "—", type: "Thư mục", note: "Hàm tiện ích dùng chung" },
        children: [
          {
            id: "src-utils-format",
            cells: { name: "format.ts", size: "2 KB", type: "TypeScript", note: "Định dạng ngày và số tiền" },
          },
        ],
      },
    ],
  },
  {
    id: "readme",
    cells: { name: "README.md", size: "800 B", type: "Markdown", note: "Kéo chuột để chọn chữ trong ô" },
  },
];

const container = document.getElementById("app");
if (!container) {
  throw new Error("Missing #app element");
}

const table = new TreeTable(container, columns, roots);

const controls = document.createElement("div");
controls.className = "controls";
const expandButton = document.createElement("button");
expandButton.type = "button";
expandButton.textContent = "Mở tất cả";
expandButton.addEventListener("click", () => table.expandAll());
const collapseButton = document.createElement("button");
collapseButton.type = "button";
collapseButton.textContent = "Thu gọn tất cả";
collapseButton.addEventListener("click", () => table.collapseAll());
controls.append(expandButton, collapseButton);
container.before(controls);
