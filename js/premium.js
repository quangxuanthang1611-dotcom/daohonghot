/* =====================================================================
   TÀI KHOẢN PREMIUM — sửa sản phẩm, giá, còn/hết hàng ở đây.
   - conhang: true = Còn hàng, false = Hết hàng
   - Thêm sản phẩm: chép 1 khối { ... } rồi sửa nội dung, nhớ đổi "slug" (dùng làm đường dẫn)
   ===================================================================== */

/* Link nhắn tin cho trưởng nhóm để đặt mua (để trống "" thì dùng link "Thông tin liên hệ") */
const LIEN_HE_MUA = {
  zalo: "",
  tele: ""
};

const PREMIUM = [
  {
    slug: "netflix",
    ten: "Netflix Premium",
    logo: "img/premium/netflix.png",
    conhang: true,
    theme: { bg: "#141414", fg: "#FFFFFF", accent: "#E50914", panel: "#1F1F1F", muted: "#B3B3B3" },
    tinhnang: [
      "Xem phim, series không quảng cáo",
      "Chất lượng tối đa 4K + HDR",
      "Xem cùng lúc trên 4 thiết bị",
      "Tải xuống tối đa 6 thiết bị"
    ],
    goi: [
      { ten: "Slot Netflix Premium 4K", mota: "Hạn dùng 1 tháng · Bảo hành 1 tháng", gia: "89.999đ" }
    ],
    baohanh: ["Bảo hành 1 tháng"],
    luuy: ["Dùng đúng profile được cung cấp"]
  },
  {
    slug: "capcut-pro",
    ten: "CapCut Pro",
    logo: "img/premium/capcut.png",
    conhang: true,
    theme: { bg: "#0B0B0B", fg: "#FFFFFF", accent: "#FFFFFF", accentText: "#0B0B0B", panel: "#1C1C1C", muted: "#A8A8A8" },
    tinhnang: [
      "Mở khóa hiệu ứng, bộ lọc và mẫu Pro",
      "Thư viện nhạc, sticker và tài nguyên cao cấp",
      "Công cụ chỉnh sửa video nâng cao",
      "Xuất video chất lượng cao, không watermark",
      "Dung lượng lưu trữ đám mây lớn hơn"
    ],
    goi: [
      { ten: "CapCut Pro cá nhân", mota: "Mail | Pass · BH 28 ngày", gia: "39.999đ" },
      { ten: "CapCut Pro 7 ngày", mota: "Email | Pass · Bảo hành mất gói Pro", gia: "19.999đ" },
      { ten: "CapCut Pro + 500 credits", mota: "6–7 ngày · BH 5 ngày · Email | Mật khẩu", gia: "15.000đ" }
    ],
    baohanh: ["Bảo hành theo từng gói", "Chỉ hỗ trợ bảo hành khi nhắn cho trưởng nhóm trước thời gian hết bảo hành"],
    hotro: ["Hướng dẫn đăng nhập, sử dụng", "Giờ hỗ trợ: 14h - 22h", "Nhắn trực tiếp để được xử lý"]
  },
  {
    slug: "telegram",
    ten: "Telegram",
    logo: "img/premium/telegram.png",
    mark: "img/premium/mark-telegram.png",   // logo mờ riêng (nét viền trắng)
    conhang: true,
    nutmua: "Nhắn tin cho trưởng nhóm để thuê",
    theme: { bg: "linear-gradient(135deg, #2AABEE, #1C8AD0)", fg: "#FFFFFF", accent: "#FFFFFF", accentText: "#1C8AD0", panel: "rgba(255,255,255,.14)", muted: "#DDF0FC", border: "#0B5E94" },
    tinhnang: [
      "★ Vào được các nhóm tin tức, hóng hớt để xem những hình ảnh, video hot trên mxh",
      "Tài khoản chính chủ",
      "Không xuất hiện quảng cáo",
      "Huy hiệu Premium",
      "Dịch chat và kênh chính xác, nhanh nhất"
    ],
    goi: [
      { ten: "Thuê tài khoản Telegram", mota: "Thời hạn 30 ngày · Có sẵn 7 ngày Premium · BH 30 ngày", gia: "30.000đ/tháng" }
    ],
    baohanh: ["Bảo hành 30 ngày"]
  },
  {
    slug: "chatgpt",
    ten: "ChatGPT",
    logo: "img/premium/chatgpt.png",
    conhang: true,
    theme: { bg: "#FFFFFF", fg: "#0D0D0D", accent: "#0D0D0D", accentText: "#FFFFFF", panel: "#F2F2F2", muted: "#5E5E5E", border: "#0D0D0D" },
    tinhnang: [
      { ten: "ChatGPT Normal", ds: ["Hỏi gì cũng được trả lời", "Tìm thông tin trên web", "Gửi ảnh và tài liệu cho AI đọc", "Tạo ảnh, phân tích số liệu"], ghichu: "Lưu ý: số lượt dùng mỗi ngày có giới hạn" },
      { ten: "ChatGPT Plus", ds: ["Dùng được nhiều hơn bản Normal", "Nhiều mô hình AI và công cụ hơn", "Nói chuyện bằng giọng nói", "Tạo ảnh, đọc và phân tích tệp"], ghichu: "ChatGPT có thể làm việc hộ bạn" }
    ],
    goi: [
      { ten: "ChatGPT Normal", mota: "Đã xác minh, Codex Hotmail", gia: "10.000đ" },
      { ten: "ChatGPT Plus • Apple Pay", mota: "ChatGPT Plus dành cho hệ điều hành iOS", gia: "190.000đ" },
      { ten: "ChatGPT Plus • Google Pay", mota: "ChatGPT Plus dành cho hệ điều hành Android", gia: "165.000đ" }
    ],
    baohanh: ["Plus và Normal: bảo hành 3 ngày", "Chỉ hỗ trợ bảo hành khi nhắn cho trưởng nhóm trước thời gian hết bảo hành"],
    hotro: ["Hướng dẫn đăng nhập, sử dụng", "Giờ hỗ trợ: 14h - 22h", "Nhắn trực tiếp để được xử lý"]
  },
  {
    slug: "youtube",
    ten: "YouTube Premium",
    logo: "img/premium/youtube.png",
    conhang: true,
    theme: { bg: "#0F0F0F", fg: "#FFFFFF", accent: "#FF0000", panel: "#202020", muted: "#AAAAAA" },
    tinhnang: [
      "Xem video không quảng cáo",
      "Tải video để xem ngoại tuyến",
      "Phát video trong nền",
      "Nghe nhạc với YouTube Music Premium"
    ],
    goi: [
      { ten: "YouTube Premium · 1 tháng", mota: "BH 30 ngày", gia: "50.000đ" },
      { ten: "YouTube Premium · 6 tháng", mota: "BHF", gia: "450.000đ" },
      { ten: "YouTube Premium · 12 tháng", mota: "BHF", gia: "650.000đ" }
    ],
    baohanh: ["Hỗ trợ đổi tài khoản trong 48 giờ; sau đó phí đổi là 30% giá gói", "Không hỗ trợ sửa lỗi 12 tháng"],
    luuy: ["Không hoàn tiền khi đang dùng muốn hủy", "Không thể gia hạn; muốn dùng tiếp cần đổi Gmail"]
  }
];
