/* =====================================================================
   BUILD — Cloudflare Pages tự chạy file này mỗi lần deploy.
   Việc nó làm: gom các tin trong content/tin/*.json thành js/news.js
   rồi chép toàn bộ web vào thư mục dist/ để đưa lên mạng.

   Chạy thử trên máy (nếu có Node):  node scripts/build.mjs --local
   (--local: cập nhật luôn js/news.js để xem bằng Live Server)
   Bình thường bạn KHÔNG cần sửa hay chạy file này.
   ===================================================================== */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");
const CONTENT = path.join(ROOT, "content", "tin");
const REQUIRED = ["tieude", "chuyenmuc", "ngay"];

// 1) Đọc tin
const files = fs.existsSync(CONTENT) ? fs.readdirSync(CONTENT).filter((f) => f.endsWith(".json")) : [];
const news = [];
for (const f of files) {
  try {
    const n = JSON.parse(fs.readFileSync(path.join(CONTENT, f), "utf8"));
    const missing = REQUIRED.filter((k) => !n[k]);
    if (missing.length) { console.warn(`! Bỏ qua ${f}: thiếu ${missing.join(", ")}`); continue; }
    if (n.noibat === false) delete n.noibat;
    for (const k of ["link", "tomtat", "anh"]) if (!n[k]) delete n[k];
    // Đường dẫn ảnh luôn dạng tương đối (img/...), kể cả khi CMS lưu "/img/..."
    if (n.anh) n.anh = String(n.anh).replace(/^\/+/, "");
    news.push(n);
  } catch (e) {
    console.warn(`! Bỏ qua ${f}: JSON lỗi (${e.message})`);
  }
}
news.sort((a, b) => String(b.ngay).localeCompare(String(a.ngay)));

const newsJs =
  "/* FILE TỰ SINH — đừng sửa tay. Đăng/sửa tin ở trang /admin. */\n" +
  "const NEWS = " + JSON.stringify(news, null, 2) + ";\n";

// 2) Chép web vào dist/
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const item of ["index.html", "css", "js", "img", "admin"]) {
  const src = path.join(ROOT, item);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(OUT, item), { recursive: true });
}
fs.writeFileSync(path.join(OUT, "js", "news.js"), newsJs);
if (process.argv.includes("--local")) fs.writeFileSync(path.join(ROOT, "js", "news.js"), newsJs);

console.log(`✓ Build xong: ${news.length} tin → dist/`);
