/* =====================================================================
   DANH SÁCH TIN — mỗi ngày bạn chỉ cần sửa file này.

   Cách thêm tin mới: copy một khối { ... } bên dưới, dán lên ĐẦU danh
   sách, sửa nội dung. Nhớ có dấu phẩy "," sau dấu "}" của mỗi tin.

   tieude    : tiêu đề tin (bắt buộc)
   chuyenmuc : một trong các mã: tin-noi-bat, mang-xa-hoi, giao-thong,
               the-thao, giai-tri, doi-song (bắt buộc)
   anh       : đường dẫn ảnh trong thư mục img/ (bắt buộc)
   link      : link bài gốc (Facebook, báo...). Để "" nếu chưa có.
   ngay      : "2026-11-28" hoặc kèm giờ "2026-11-28 08:30" (bắt buộc)
   tomtat    : 1–2 câu tóm tắt (không bắt buộc)
   noibat    : true để đưa tin lên ô to đầu trang (không bắt buộc)

   Thứ tự trong file không quan trọng — web tự xếp tin mới nhất lên đầu.
   ===================================================================== */

const NEWS = [
  {
    tieude: "Cái kết cho những kẻ gian dối, tham lam?",
    chuyenmuc: "tin-noi-bat",
    anh: "img/tinnotbat.jpg",
    link: "https://www.facebook.com/share/p/1EtLv57T9Y/",
    ngay: "2026-11-28 09:00",
    noibat: true
  },
  {
    tieude: "Trần Hà Linh tái hiện pha cưỡi ngựa đình đám, muốn trở lại top 1 server VN",
    chuyenmuc: "mang-xa-hoi",
    anh: "img/mxh.jpg",
    link: "https://www.facebook.com/share/p/1DYg5gUjDr/",
    ngay: "2026-11-28 08:00"
  },
  {
    tieude: "Sự việc trên đại lộ Thăng Long chỉ là sự trùng hợp hay là có \"ma thuật đen\" can thiệp?",
    chuyenmuc: "giao-thong",
    anh: "img/giaothong.jpg",
    link: "https://www.facebook.com/share/p/14wzBhx6HTJ/",
    ngay: "2026-11-27 20:00"
  },
  {
    tieude: "Cộng đồng mạng tranh cãi xem Harry Kane và Mbappe ai mới là người xứng đáng với quả bóng vàng hơn",
    chuyenmuc: "the-thao",
    anh: "img/thethao.jpg",
    link: "https://thanhnien.vn/qua-bong-vang-2026-harry-kane-xuc-dong-toi-gan-nhu-khong-noi-nen-loi-185261027062539831.htm",
    ngay: "2026-11-27 15:00"
  },
  {
    tieude: "TIÊN LỮ, HƯNG YÊN ‼️ Sáng nay đi khám nghĩa vụ quân sự, anh em bất ngờ trước nhan sắc của một đồng đội. Nhìn qua cứ tưởng đi nhầm phòng khám",
    chuyenmuc: "giai-tri",
    anh: "img/giaitri.jpg",
    link: "https://www.facebook.com/share/p/18UgeKQFQ1/",
    ngay: "2026-11-26 10:00"
  },
  {
    tieude: "Trúng số 10 tỷ đồng, người đàn ông ở Cà Mau bỏ lại sạp rau để đi lĩnh thưởng",
    chuyenmuc: "doi-song",
    anh: "img/doisong.jpg",
    link: "", // TODO: dán link bài viết vào đây
    ngay: "2026-11-25 18:00"
  }
];
