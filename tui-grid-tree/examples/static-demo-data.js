window.DEMO_TREE_DATA = {
  columns: [
    { key: "name", title: "Tên", tree: true },
    { key: "code", title: "Mã" },
    { key: "type", title: "Loại" },
    { key: "note", title: "Ghi chú" },
  ],
  roots: [
    {
      id: "erp",
      cells: {
        name: "Hệ thống Quản trị Doanh nghiệp",
        code: "ERP-2026",
        type: "Khối chính",
        note: "Kế hoạch vận hành toàn tập đoàn năm 2026\nBao gồm bán hàng, đơn hàng, hoàn tiền và kho vận\nCập nhật tiến độ định kỳ mỗi thứ Sáu hàng tuần",
      },
      children: [
        {
          id: "erp-sales",
          cells: {
            name: "Khối Bán hàng & Đơn hàng",
            code: "SLS-01",
            type: "Phòng ban",
            note: "Quản lý hợp đồng B2B và đơn hàng thiết bị",
          },
          children: [
            {
              id: "erp-order-165",
              cells: {
                name: "Đơn hàng 00165 — Thiết bị văn phòng",
                code: "DH-00165",
                type: "Đơn hàng",
                note: "Khách hàng: Công ty Cổ phần ABC\nTrạng thái: Đang giao đợt 1 tại TP.HCM\nYêu cầu giao trong giờ hành chính kèm biên bản bàn giao",
              },
              children: [
                {
                  id: "erp-order-165-hp",
                  cells: {
                    name: "Nhóm Máy in & Mực in HP",
                    code: "GRP-HP",
                    type: "Nhóm hàng",
                    note: "Thiết bị in ấn và vật tư chính hãng HP",
                  },
                  children: [
                    {
                      id: "erp-order-165-hp-1",
                      cells: {
                        name: "HP CF252XM No. 410X MultiPack",
                        code: "SKU-410X-M",
                        type: "Vật tư",
                        note: "Số lượng đặt: 10 bộ (3 màu CMY)\nKho xuất: Kho Miền Nam — Kệ A2\nHạn sử dụng mực: 24 tháng kể từ ngày xuất xưởng",
                      },
                    },
                    {
                      id: "erp-order-165-hp-2",
                      cells: {
                        name: "HP CF410XD No. 410X 2-Pack Black",
                        code: "SKU-410X-B",
                        type: "Vật tư",
                        note: "Số lượng đặt: 15 hộp mực đen đôi",
                      },
                    },
                    {
                      id: "erp-order-165-hp-3",
                      cells: {
                        name: "HP Color LaserJet Pro MFP M477fdw",
                        code: "SKU-M477",
                        type: "Thiết bị",
                        note: "Số lượng đặt: 3 máy in đa năng có Wi-Fi\nKèm cáp nguồn, dây mạng và bộ mực demo theo hộp\nKiểm tra tem niêm phong và kích hoạt bảo hành điện tử",
                      },
                    },
                  ],
                },
                {
                  id: "erp-order-165-display",
                  cells: {
                    name: "Nhóm Màn hình & Phụ kiện",
                    code: "GRP-DSP",
                    type: "Nhóm hàng",
                    note: "Màn hình trình chiếu phòng họp",
                  },
                  children: [
                    {
                      id: "erp-order-165-display-1",
                      cells: {
                        name: '43" Philips 43PUS7303',
                        code: "SKU-PH43",
                        type: "Thiết bị",
                        note: "Màn hình 4K UHD lắp phòng họp tầng 5",
                      },
                    },
                    {
                      id: "erp-order-165-display-2",
                      cells: {
                        name: "Remote Control Philips SRP2018",
                        code: "SKU-SRP20",
                        type: "Phụ kiện",
                        note: "Điều khiển thay thế chính hãng kèm pin AAA",
                      },
                    },
                  ],
                },
              ],
            },
            {
              id: "erp-order-166",
              cells: {
                name: "Đơn hàng 00166 — Hạ tầng mạng",
                code: "DH-00166",
                type: "Đơn hàng",
                note: "Nâng cấp mạng văn phòng chi nhánh Đà Nẵng",
              },
              children: [
                {
                  id: "erp-order-166-sw",
                  cells: {
                    name: "Switch Cisco Catalyst 24-Port",
                    code: "NET-SW24",
                    type: "Thiết bị",
                    note: "Hỗ trợ PoE+ 370W cho điện thoại IP và AP\nĐã cấu hình sẵn VLAN theo sơ đồ mạng nội bộ\nBảo hành phần cứng 36 tháng theo gói SmartNet",
                  },
                },
                {
                  id: "erp-order-166-ap",
                  cells: {
                    name: "Access Point Wi-Fi 6 Enterprise",
                    code: "NET-AP6",
                    type: "Thiết bị",
                    note: "Bộ 6 thiết bị gắn trần kèm bracket",
                  },
                },
                {
                  id: "erp-order-166-rack",
                  cells: {
                    name: "Tủ rack 42U & phụ kiện nguồn",
                    code: "NET-RK42",
                    type: "Nhóm hàng",
                    note: "Lắp đặt tại phòng server tầng 2",
                  },
                  children: [
                    {
                      id: "erp-order-166-rack-pdu",
                      cells: {
                        name: "Thanh nguồn PDU 12 cổng",
                        code: "PWR-PDU12",
                        type: "Phụ kiện",
                        note: "Chuẩn C13/C14 có chống sét lan truyền",
                      },
                    },
                    {
                      id: "erp-order-166-rack-ups",
                      cells: {
                        name: "Bộ lưu điện UPS Online 3kVA",
                        code: "PWR-UPS3K",
                        type: "Thiết bị",
                        note: "Thời gian lưu điện 25 phút ở mức tải 70%\nTích hợp card SNMP cảnh báo qua email khi mất điện\nKiểm tra định kỳ ắc quy 6 tháng một lần",
                      },
                    },
                  ],
                },
              ],
            },
            {
              id: "erp-refund-164",
              cells: {
                name: "Hoàn tiền 00164 — Đổi trả sản phẩm",
                code: "HT-00164",
                type: "Hoàn tiền",
                note: "Lý do: Khách hàng đổi sang model màn hình lớn hơn\nHàng hoàn trả đã kiểm định nguyên vẹn tại kho\nĐã lập lệnh hoàn tiền qua chuyển khoản ngân hàng",
              },
              children: [
                {
                  id: "erp-refund-164-qc",
                  cells: {
                    name: "Biên bản kiểm định kho",
                    code: "QC-164",
                    type: "Chứng từ",
                    note: "Xác nhận đầy đủ phụ kiện, không trầy xước",
                  },
                },
                {
                  id: "erp-refund-164-pay",
                  cells: {
                    name: "Phiếu chi hoàn tiền chuyển khoản",
                    code: "PC-164",
                    type: "Chứng từ",
                    note: "Đã duyệt bởi Kế toán trưởng",
                  },
                },
              ],
            },
          ],
        },
        {
          id: "erp-warehouse",
          cells: {
            name: "Khối Kho vận & Giao nhận",
            code: "WH-02",
            type: "Phòng ban",
            note: "Quản lý tồn kho hai miền Nam — Bắc",
          },
          children: [
            {
              id: "erp-wh-hcm",
              cells: {
                name: "Kho Miền Nam (TP.HCM)",
                code: "WH-HCM",
                type: "Kho hàng",
                note: "Kho trung tâm khu công nghiệp Tân Bình",
              },
              children: [
                {
                  id: "erp-wh-hcm-a",
                  cells: {
                    name: "Khu A — Hàng điện tử",
                    code: "ZN-A",
                    type: "Khu vực",
                    note: "Kiểm soát nhiệt độ 22°C và độ ẩm dưới 55%",
                  },
                  children: [
                    {
                      id: "erp-wh-hcm-a1",
                      cells: {
                        name: "Kệ A1 — Máy tính & Màn hình",
                        code: "RK-A1",
                        type: "Vị trí",
                        note: "Tồn kho hiện tại: 48 kiện hàng",
                      },
                    },
                    {
                      id: "erp-wh-hcm-a2",
                      cells: {
                        name: "Kệ A2 — Thiết bị in ấn",
                        code: "RK-A2",
                        type: "Vị trí",
                        note: "Tồn kho hiện tại: 32 máy in & 120 hộp mực\nƯu tiên xuất theo nguyên tắc FIFO\nKiểm kê đối soát vào cuối mỗi tháng",
                      },
                    },
                  ],
                },
                {
                  id: "erp-wh-hcm-b",
                  cells: {
                    name: "Khu B — Vật tư tiêu hao",
                    code: "ZN-B",
                    type: "Khu vực",
                    note: "Giấy in, dây cáp, phụ kiện đóng gói",
                  },
                },
              ],
            },
            {
              id: "erp-wh-hn",
              cells: {
                name: "Kho Miền Bắc (Hà Nội)",
                code: "WH-HN",
                type: "Kho hàng",
                note: "Kho phân phối khu vực miền Bắc",
              },
              children: [
                {
                  id: "erp-wh-hn-c",
                  cells: {
                    name: "Khu C — Thiết bị mạng",
                    code: "ZN-C",
                    type: "Khu vực",
                    note: "Switch, router, tủ rack và cáp quang",
                  },
                },
                {
                  id: "erp-wh-hn-d",
                  cells: {
                    name: "Khu D — Hàng chờ xuất",
                    code: "ZN-D",
                    type: "Khu vực",
                    note: "Đơn hàng đã đóng gói chờ xe giao nhận\nChuyến sáng xuất phát lúc 08:30\nChuyến chiều xuất phát lúc 14:00",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "platform",
      cells: {
        name: "Dự án Nền tảng Web & API",
        code: "WEB-2026",
        type: "Dự án",
        note: "Hệ thống thư viện giao diện và dịch vụ backend",
      },
      children: [
        {
          id: "platform-docs",
          cells: {
            name: "Tài liệu kỹ thuật",
            code: "DOC-01",
            type: "Thư mục",
            note: "Lưu trữ đặc tả nghiệp vụ và tài liệu API",
          },
          children: [
            {
              id: "platform-docs-spec",
              cells: {
                name: "Đặc tả yêu cầu.md",
                code: "DOC-SPEC",
                type: "Markdown",
                note: "Bản nháp v2 đã chốt phạm vi giai đoạn 1\nBao gồm luồng xác thực và phân quyền người dùng\nChờ phản hồi cuối từ khách hàng trước khi đóng bản",
              },
            },
            {
              id: "platform-docs-api",
              cells: {
                name: "API Specification",
                code: "DOC-API",
                type: "Thư mục",
                note: "Chuẩn OpenAPI 3.1 kèm ví dụ request/response",
              },
              children: [
                {
                  id: "platform-docs-api-v1",
                  cells: {
                    name: "v1 — Core Services",
                    code: "API-V1",
                    type: "Phiên bản",
                    note: "Các endpoint nền tảng ổn định",
                  },
                  children: [
                    {
                      id: "platform-docs-api-v1-auth",
                      cells: {
                        name: "auth.http",
                        code: "EP-AUTH",
                        type: "HTTP",
                        note: "POST /login: trả về 401 khi sai mật khẩu\nPOST /refresh: gia hạn access token bằng refresh token\nPOST /logout: thu hồi phiên đăng nhập hiện tại",
                      },
                    },
                    {
                      id: "platform-docs-api-v1-users",
                      cells: {
                        name: "users.http",
                        code: "EP-USER",
                        type: "HTTP",
                        note: "CRUD người dùng kèm phân trang và tìm kiếm\nHỗ trợ lọc theo vai trò và trạng thái kích hoạt\nYêu cầu quyền quản trị khi xóa tài khoản",
                      },
                    },
                    {
                      id: "platform-docs-api-v1-roles",
                      cells: {
                        name: "roles.http",
                        code: "EP-ROLE",
                        type: "HTTP",
                        note: "Quản lý nhóm quyền RBAC theo phòng ban",
                      },
                    },
                  ],
                },
                {
                  id: "platform-docs-api-v2",
                  cells: {
                    name: "v2 — Reporting & Export",
                    code: "API-V2",
                    type: "Phiên bản",
                    note: "Báo cáo tổng hợp và xuất tệp bất đồng bộ",
                  },
                  children: [
                    {
                      id: "platform-docs-api-v2-reports",
                      cells: {
                        name: "reports.http",
                        code: "EP-RPT",
                        type: "HTTP",
                        note: "Truy vấn doanh thu theo chi nhánh và quý",
                      },
                    },
                    {
                      id: "platform-docs-api-v2-exports",
                      cells: {
                        name: "exports.http",
                        code: "EP-EXP",
                        type: "HTTP",
                        note: "POST /exports: khởi tạo job xuất Excel/CSV\nGET /exports/:id: kiểm tra tiến độ xử lý nền\nLink tải tự hết hạn sau 24 giờ vì lý do bảo mật",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "platform-src",
          cells: {
            name: "Mã nguồn (src)",
            code: "SRC-01",
            type: "Thư mục",
            note: "Mã nguồn TypeScript của thư viện tui-grid-tree",
          },
          children: [
            {
              id: "platform-src-main",
              cells: {
                name: "main.ts",
                code: "F-MAIN",
                type: "TypeScript",
                note: "Điểm vào ứng dụng demo",
              },
            },
            {
              id: "platform-src-lib",
              cells: {
                name: "lib",
                code: "DIR-LIB",
                type: "Thư mục",
                note: "Lõi thư viện đóng gói độc lập (CSS riêng + JS thuần)",
              },
              children: [
                {
                  id: "platform-src-lib-model",
                  cells: {
                    name: "tree-model.ts",
                    code: "F-MOD",
                    type: "TypeScript",
                    note: "Kiểu dữ liệu và hàm duyệt cây DFS thuần",
                  },
                },
                {
                  id: "platform-src-lib-state",
                  cells: {
                    name: "tree-state.ts",
                    code: "F-STA",
                    type: "TypeScript",
                    note: "Quản lý trạng thái mở/thu gọn tách khỏi DOM",
                  },
                },
                {
                  id: "platform-src-lib-guides",
                  cells: {
                    name: "tree-guides.ts",
                    code: "F-GUI",
                    type: "TypeScript",
                    note: "Tính đường trục dọc và nhánh nối theo độ sâu\nThuật toán tuyến tính O(n) duyệt hai chiều\nKhông vẽ thừa ở node gốc đơn lẻ hoặc nhánh đã đóng",
                  },
                },
                {
                  id: "platform-src-lib-renderer",
                  cells: {
                    name: "tree-renderer.ts",
                    code: "F-REN",
                    type: "TypeScript",
                    note: "Render DOM bằng textContent, event delegation và giữ focus",
                  },
                },
                {
                  id: "platform-src-lib-table",
                  cells: {
                    name: "tree-table.ts",
                    code: "F-TBL",
                    type: "TypeScript",
                    note: "API công khai TreeTable tương thích ngược 100%",
                  },
                },
                {
                  id: "platform-src-lib-element",
                  cells: {
                    name: "tree-table-element.ts",
                    code: "F-ELM",
                    type: "TypeScript",
                    note: "Web Component <tui-tree-table> dùng Shadow DOM\nTự động nạp file tui-grid-tree.css tách riêng vào ShadowRoot\nAn toàn khi import trên Node/SSR không có HTMLElement",
                  },
                },
              ],
            },
            {
              id: "platform-src-utils",
              cells: {
                name: "utils",
                code: "DIR-UTL",
                type: "Thư mục",
                note: "Hàm tiện ích dùng chung",
              },
              children: [
                {
                  id: "platform-src-utils-format",
                  cells: {
                    name: "format.ts",
                    code: "F-FMT",
                    type: "TypeScript",
                    note: "Định dạng ngày giờ theo chuẩn Việt Nam\nĐịnh dạng số tiền VNĐ và phân cách hàng nghìn\nXử lý an toàn các giá trị rỗng hoặc không hợp lệ",
                  },
                },
                {
                  id: "platform-src-utils-validate",
                  cells: {
                    name: "validate.ts",
                    code: "F-VAL",
                    type: "TypeScript",
                    note: "Kiểm tra tính hợp lệ của dữ liệu đầu vào",
                  },
                },
              ],
            },
          ],
        },
        {
          id: "platform-tests",
          cells: {
            name: "Kiểm thử (tests)",
            code: "TST-01",
            type: "Thư mục",
            note: "Bộ kiểm thử đơn vị chạy bằng Vitest + jsdom",
          },
          children: [
            {
              id: "platform-tests-model",
              cells: {
                name: "tree-model.test.ts",
                code: "T-MOD",
                type: "Vitest",
                note: "Kiểm tra flattenVisibleRows, collectExpandableIds và TreeState",
              },
            },
            {
              id: "platform-tests-guides",
              cells: {
                name: "tree-guides.test.ts",
                code: "T-GUI",
                type: "Vitest",
                note: "Kiểm tra đường kẻ cây trên cây đơn gốc và đa cấp",
              },
            },
            {
              id: "platform-tests-table",
              cells: {
                name: "tree-table.test.ts",
                code: "T-TBL",
                type: "Vitest",
                note: "Kiểm tra DOM, chống XSS, giữ focus và ghi chú nhiều dòng",
              },
            },
            {
              id: "platform-tests-element",
              cells: {
                name: "tree-table-element.test.ts",
                code: "T-ELM",
                type: "Vitest",
                note: "Kiểm tra Shadow DOM và nạp stylesheet rời cho <tui-tree-table>",
              },
            },
          ],
        },
      ],
    },
    {
      id: "cloud",
      cells: {
        name: "Vận hành & Hạ tầng Cloud",
        code: "OPS-2026",
        type: "Hạ tầng",
        note: "Quản lý cụm máy chủ và phân phối nội dung tĩnh",
      },
      children: [
        {
          id: "cloud-prod",
          cells: {
            name: "Môi trường Production",
            code: "ENV-PRD",
            type: "Môi trường",
            note: "Cam kết SLA 99.95% hoạt động liên tục",
          },
          children: [
            {
              id: "cloud-prod-apac",
              cells: {
                name: "Cluster Châu Á (ap-southeast-1)",
                code: "CL-SG1",
                type: "Cluster",
                note: "Đặt tại Singapore, độ trễ trung bình 32ms từ Việt Nam",
              },
              children: [
                {
                  id: "cloud-prod-apac-gw",
                  cells: {
                    name: "API Gateway & Load Balancer",
                    code: "SVC-GW",
                    type: "Dịch vụ",
                    note: "Tự động cân bằng tải và gia hạn chứng chỉ TLS",
                  },
                  children: [
                    {
                      id: "cloud-prod-apac-gw-1",
                      cells: {
                        name: "Node Ingress 01",
                        code: "ND-IG1",
                        type: "Node",
                        note: "Zone A — Đang hoạt động ổn định",
                      },
                    },
                    {
                      id: "cloud-prod-apac-gw-2",
                      cells: {
                        name: "Node Ingress 02",
                        code: "ND-IG2",
                        type: "Node",
                        note: "Zone B — Sẵn sàng chuyển đổi dự phòng",
                      },
                    },
                  ],
                },
                {
                  id: "cloud-prod-apac-db",
                  cells: {
                    name: "Cơ sở dữ liệu PostgreSQL",
                    code: "SVC-DB",
                    type: "Cơ sở dữ liệu",
                    note: "Phiên bản PostgreSQL 16 với sao lưu tự động hằng ngày\nLưu trữ bản snapshot theo điểm thời gian (PITR) trong 14 ngày\nTách riêng kết nối ghi (Primary) và đọc báo cáo (Replica)",
                  },
                  children: [
                    {
                      id: "cloud-prod-apac-db-primary",
                      cells: {
                        name: "Primary Instance",
                        code: "DB-PRI",
                        type: "Node",
                        note: "Xử lý toàn bộ giao dịch ghi chính",
                      },
                    },
                    {
                      id: "cloud-prod-apac-db-replica",
                      cells: {
                        name: "Read Replica 01",
                        code: "DB-REP",
                        type: "Node",
                        note: "Phục vụ truy vấn báo cáo và xuất dữ liệu",
                      },
                    },
                  ],
                },
              ],
            },
            {
              id: "cloud-prod-cdn",
              cells: {
                name: "CDN & Static Hosting",
                code: "SVC-CDN",
                type: "Dịch vụ",
                note: "Phân phối riêng file tui-grid-tree.css và tui-grid-tree.iife.js",
              },
            },
          ],
        },
        {
          id: "cloud-staging",
          cells: {
            name: "Môi trường Staging",
            code: "ENV-STG",
            type: "Môi trường",
            note: "Kiểm thử tích hợp trước khi phát hành chính thức",
          },
          children: [
            {
              id: "cloud-staging-ci",
              cells: {
                name: "Pipeline CI/CD",
                code: "OPS-CI",
                type: "Tự động hóa",
                note: "Tự động chạy test, typecheck và build thư viện khi push",
              },
            },
            {
              id: "cloud-staging-mon",
              cells: {
                name: "Giám sát & Cảnh báo",
                code: "OPS-MON",
                type: "Giám sát",
                note: "Thu thập log tập trung và số liệu độ trễ API\nGửi cảnh báo tức thời qua Slack khi tỷ lệ lỗi vượt 1%\nLưu trữ biểu đồ hiệu năng trong 30 ngày gần nhất",
              },
            },
          ],
        },
      ],
    },
    {
      id: "readme",
      cells: {
        name: "README.md — Hướng dẫn nhanh",
        code: "DOC-RD",
        type: "Markdown",
        note: "Kéo chuột để chọn chữ tự do trong từng ô (kể cả ô nhiều dòng)\nCSS (tui-grid-tree.css) và JS (tui-grid-tree.iife.js / .js) đã tách rời hoàn toàn\nDùng được cho static web app (<link> + <script>) và JS/TS module",
      },
    },
  ],
};
