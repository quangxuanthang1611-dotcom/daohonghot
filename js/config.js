/* =====================================================================
   CẤU HÌNH CHUNG — ít khi phải sửa.
   ===================================================================== */

/* Chuyên mục: mã (dùng trong URL và news.js), tên hiển thị, màu nhấn */
const CATEGORIES = [
  { slug: "tin-noi-bat", ten: "Tin nổi bật", mau: "#C76A12" },
  { slug: "mang-xa-hoi", ten: "Mạng xã hội", mau: "#16835D" },
  { slug: "giao-thong",  ten: "Giao thông",  mau: "#7057A3" },
  { slug: "the-thao",    ten: "Thể thao",    mau: "#2563EB" },
  { slug: "giai-tri",    ten: "Giải trí",    mau: "#C83E4D" },
  { slug: "doi-song",    ten: "Đời sống",    mau: "#66833D" }
];

/* Các nhóm trong popup "Danh sách nhóm" */
const GROUPS = [
  { ten: "Nhóm Facebook", mota: "Cập nhật tin tức hot mỗi ngày", link: "https://www.facebook.com/groups/daohonghot" },
  { ten: "Nhóm Tổng Hợp", mota: "Tất cả các nhóm",                link: "https://beacons.ai/anhhthu02" },
  { ten: "Kênh Telegram", mota: "Kênh hóng tin tức, drama, tình hình giao thông", link: "https://t.me/daohonghot" }
];

/* Các nút mạng xã hội (banner + chân trang) */
const SOCIALS = [
  { ten: "Nhóm Zalo", icon: "img/icon-zalo.png", link: "https://zalo.me/g/9qqoxxap2qn41csvmtns" },
  { ten: "Page Fb",   icon: "img/icon-fb.png",   link: "https://www.facebook.com/profile.php?id=61562500706650" },
  { ten: "Nhóm Fb",   icon: "img/icon-fb.png",   link: "https://www.facebook.com/groups/1552284202666118" },
  { ten: "Kênh Tele", icon: "img/icon-tele.png", link: "https://t.me/anthu04" }
];

/* Link "Thông tin liên hệ" */
const CONTACT_LINK = "https://beacons.ai/anhhthu02";

/* Số tin hiện mỗi lần (bấm "Xem thêm" để hiện tiếp) */
const PAGE_SIZE = 12;
