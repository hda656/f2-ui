# F2 UI 0.3.0

Token và thành phần CSS dựng từ bảng biến của file Figma **F2 Design Systems**. Không cần build, không cần framework.

## Cài nhanh (3 bước)
1. Chép thư mục này vào dự án (ví dụ `public/f2-ui/`).
2. Trong `<head>`: nạp font Inter, `tokens.css`, `components.css` (xem `starter.html`).
3. Dán đoạn script chống chớp sáng/tối trong `starter.html` vào đầu `<head>`, rồi nạp `f2-ui.js` cuối `<body>`.

Mở `starter.html` bằng trình duyệt để xem chạy ngay.

## Gồm những gì
| File | Dùng để |
|---|---|
| `tokens.css` | Biến CSS: màu thô, màu ngữ nghĩa (sáng/tối), alias shadcn, bo góc, khoảng cách, chữ |
| `components.css` | Class thành phần: `.btn` `.input` `.card` `.badge` `.alert` `.switch` `.tabs` `table` |
| `f2-ui.js` | Chế độ tối, switch, tabs có bàn phím. Tuỳ chọn |
| `tailwind-theme.css` | Cấu hình Tailwind v4 dùng cùng token |
| `tokens.json` | Toàn bộ token dạng JSON (cho script, Style Dictionary, Figma plugin…) |

## Chế độ tối
Token tối nằm dưới class `.dark` trên `<html>`. Dùng `F2UI.setTheme('light' | 'dark' | 'system')`; lựa chọn lưu ở `localStorage['f2-theme']`.
Chế độ tối **không phải đảo màu**: ví dụ nút chính dùng `blue/11` ở sáng và `blue/8` ở tối. Vì vậy luôn dùng token ngữ nghĩa, đừng tự đảo.

## Dùng với Tailwind v4
```css
@import "tailwindcss";
@import "./f2-ui/tokens.css";
@import "./f2-ui/tailwind-theme.css";
```
Rồi viết `class="bg-primary text-primary-foreground rounded-lg"`.
**Lưu ý:** `tailwind-theme.css` xoá bảng màu mặc định của Tailwind (`--color-*: initial`) để không lẫn màu ngoài hệ thống. `bg-blue-9` vẫn dùng được (là bậc 9 của họ blue trong F2).

## Dùng với React / Vue
Chỉ cần class; tự quản lý state:
```jsx
<button className="switch" role="switch" aria-checked={on} onClick={() => setOn(!on)} />
<button className={'btn ' + (danger ? 'destructive' : '')} aria-busy={loading}>Lưu</button>
```
Không nạp `f2-ui.js` cho switch/tabs trong trường hợp này; chỉ dùng `F2UI.setTheme` nếu muốn.

## Quy ước
- Không viết mã màu trong CSS ứng dụng. Dùng `var(--text-primary)`, `var(--border-subtle-01)`…
- Hai tầng tên: **ngữ nghĩa** (`--button-primary`) và **alias shadcn** (`--primary`). Ưu tiên ngữ nghĩa khi viết thành phần mới.
- Trạng thái dùng thuộc tính ARIA, không dùng class: `aria-selected`, `aria-checked`, `aria-invalid`, `aria-busy`, `disabled`.
- Chiều cao điều khiển: 32px mặc định (`--control-h`), 36px `.lg`.

## Thêm thành phần mới (checklist)
1. Chỉ dùng token (`var(--…)`), không hex.
2. Kiểm ở **cả sáng và tối**; chữ thường ≥ 4.5:1, thành phần UI ≥ 3:1.
3. Có `:focus-visible` thấy được, có trạng thái disabled.
4. Dùng thẻ gốc (`button`, `input`) trước khi dùng `role`.
5. Ghi vào `CHANGELOG.md`.

## Phạm vi thật
- Mới có **14 trong 66** thành phần của file Figma.
- Đã kiểm cây trợ năng của Chrome (thứ trình đọc màn hình nhận), tương phản và bàn phím bằng script. Chưa nghe thử bằng NVDA/VoiceOver thật.
- Code Connect chưa dùng được (cần thành phần đã publish và gói Organization/Enterprise).
