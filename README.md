# Đảo Hóng Hớt — hướng dẫn nhanh

Web chạy trên **Cloudflare Pages**: https://daohonghot.pages.dev

## Đăng tin mỗi ngày
1. Mở **https://daohonghot.pages.dev/admin** → đăng nhập bằng GitHub.
2. Bấm **Tin tức → Tạo mới**, điền tiêu đề, chọn chuyên mục, tải ảnh, dán link.
3. Bấm **Lưu / Đăng**. Khoảng 1 phút sau tin lên web.

Người phụ đăng tin: cần tài khoản GitHub và được mời vào repo
(GitHub → repo daohonghot → Settings → Collaborators → Add people).

## Sửa code trên máy (giao diện, chuyên mục…)
1. **Trước khi sửa:** GitHub Desktop → **Fetch origin → Pull origin** (lấy tin mới về máy).
2. Sửa bằng VS Code, lưu.
3. GitHub Desktop → ghi Summary → **Commit to main → Push origin**.

## Các file
| File / thư mục | Dùng để |
|---|---|
| `content/tin/` | Mỗi tin một file — do trang /admin tạo, **không cần sửa tay** |
| `img/uploads/` | Ảnh tải lên từ trang /admin |
| `js/config.js` | Chuyên mục, link nhóm, link mạng xã hội |
| `index.html` | Nội quy nhóm, trang Hướng dẫn, Hỏi đáp (sửa chữ trực tiếp) |
| `css/style.css` | Giao diện, màu sắc |
| `admin/config.yml` | Cấu hình trang quản trị (các ô trong form đăng tin) |
| `js/app.js`, `scripts/`, `functions/` | Phần xử lý — bình thường không cần đụng |
| `js/news.js` | **Tự sinh** khi deploy — đừng sửa tay |

Nếu đổi chuyên mục trong `js/config.js`, nhớ đổi cả danh sách trong `admin/config.yml`.

## Xem thử trên máy
Bấm đúp `index.html` hoặc Live Server. Tin trên máy có thể cũ hơn web thật —
muốn cập nhật thì (nếu có cài Node) chạy: `node scripts/build.mjs --local`.
