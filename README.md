# Đảo Hóng Hớt — hướng dẫn nhanh

## Thêm tin mới mỗi ngày
1. Chép ảnh vào thư mục `img/` (nên đặt tên không dấu, không khoảng trắng, ví dụ `2026-11-29-tai-nan.jpg`).
2. Mở `js/news.js`, copy một khối `{ ... },` rồi dán lên đầu danh sách và sửa nội dung.
3. Lưu file, bấm Commit trên GitHub (hoặc kéo thả lên Netlify) → web tự cập nhật.

## Các file
| File | Dùng để |
|---|---|
| `js/news.js` | Danh sách tin — **sửa hằng ngày** |
| `js/config.js` | Chuyên mục, link nhóm, link mạng xã hội |
| `index.html` | Nội quy nhóm, trang Hướng dẫn, trang Hỏi đáp (sửa chữ trực tiếp) |
| `css/style.css` | Giao diện, màu sắc |
| `js/app.js` | Phần xử lý — bình thường không cần đụng |
| `_redirects` | Giúp các link `/giai-tri`, `/the-thao`... chạy được trên Netlify |

## Xem thử trên máy
Bấm đúp `index.html` là xem được (đường dẫn sẽ có dạng `index.html#/giai-tri`).
Trên Netlify đường dẫn sẽ đẹp: `daohonghot.netlify.app/giai-tri`.
