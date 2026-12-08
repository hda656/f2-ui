# Changelog

## 0.3.0 — 08/12/2026
- `f2-charts.js`: biểu đồ cột, đường, vùng, bản đồ nhiệt bằng SVG; tooltip, chú giải, nhãn cuối đường, bảng dữ liệu thay thế.
- Màu biểu đồ phân loại `--viz-1..5` (đã chạy bộ kiểm bảng màu: mù màu, độ sáng, tương phản, cả sáng và tối).
- Khối mẫu: đăng nhập, tổng quan số liệu, bảng có lọc, cài đặt, trạng thái trống (class `blk-*`, co giãn theo khung chứa).
- Registry kiểu shadcn: `registry.json`, `r/f2-theme.json`, `r/f2-ui.json`.
- Sửa: alias shadcn (`--primary`…) khai báo lại trong `.dark` để đúng khi `.dark` lồng trong vùng sáng.

## 0.2.0 — 08/12/2026
- Thêm 6 thành phần, số đo lấy từ file Figma: checkbox (18×18, bo 4), radio (16, vòng dày khi chọn), select (cao 32, bo 8, nền Field/01), dialog (rộng 466, bo 16, footer nền Layer/accent-01, nút đóng 36), tooltip (nền Background/default, 12px, padding 4×8, bo 6), progress (cao 4, rãnh Button/secondary).
- Tooltip thêm viền 1px so với Figma để không chìm vào nền cùng màu.
- `f2-ui.js`: mở/đóng dialog (`data-f2-open`, `data-f2-close`), Esc ẩn tooltip.
- Button: hover/active cho destructive, nút icon, trạng thái loading; textarea và select dùng `.input`; `.sr-only`, `.table-wrap`.
- Kiểm: cây trợ năng của Chrome trên 26 trang (0 lỗi tên, tiêu đề, landmark), tương phản sáng/tối 0 lỗi, không trùng id.

## 0.1.0
- Token: 752 biến thô (Radix 31 họ × 12 bậc, sáng/tối), 120 token ngữ nghĩa, 32 alias kiểu shadcn — đọc từ file Figma F2.
- Thành phần (8): button, input/field, card, badge, alert, switch, table, tabs (+ avatar, sidebar).
- `f2-ui.js`: setTheme, switch, tabs có bàn phím (mũi tên, Home, End).
- `tailwind-theme.css`: Tailwind v4 (@theme). Đã kiểm bằng Tailwind 4.3.5.

## Chưa có
- 52/66 thành phần còn lại; Code Connect (cần gói Figma Organization/Enterprise).
