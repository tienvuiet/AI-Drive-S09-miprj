# Spec: Quản lý thư viện sách câu lạc bộ (`library`)

Người duyệt: Trần Trí Dương · Trạng thái: đã duyệt

## User story
Là chị Ngọc (người phụ trách thư viện câu lạc bộ Đọc sách), mình muốn quản lý danh sách sách, mượn, trả, xem phiếu quá hạn và tìm sách theo tên hoặc tác giả, để xử lý nhanh yêu cầu của bạn đọc mà không cần dò sổ tay.

## Tiêu chí chấp nhận

1. **Xem danh sách sách:**
   `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` (đủ 8 dòng từ S01 đến S08) → mã thoát 0.
2. **Mượn sách hợp lệ:**
   `node scripts/try.js borrow S03 BD05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
3. **Mượn sách không phân biệt hoa thường và khoảng trắng:**
   `node scripts/try.js borrow " s03 " " bd05 "` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
4. **Lỗi mượn sách — không có sách:**
   `node scripts/try.js borrow S99 BD01` → `Không có sách S99` → mã thoát 1.
5. **Lỗi mượn sách — bạn đọc có phiếu quá hạn:**
   `node scripts/try.js borrow S03 BD04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1.
6. **Lỗi mượn sách — bạn đọc đang giữ 3 cuốn:**
   `node scripts/try.js borrow S03 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1.
7. **Lỗi mượn sách — sách đã hết bản:**
   `node scripts/try.js borrow S02 BD05` → `Sách S02 đã hết bản` → mã thoát 1.
8. **Trả sách đúng hạn:**
   `node scripts/try.js return PM004` → `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0.
9. **Trả sách trễ hạn:**
   `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0.
10. **Lỗi trả sách — phiếu đã trả:**
    `node scripts/try.js return PM001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1.
11. **Xem danh sách phiếu quá hạn:**
    `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` và `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0.
12. **Tìm sách theo chủ đề hoặc tác giả (không dấu, chữ thường):**
    `node scripts/try.js search "mang"` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0.
13. **Tìm sách theo tên tác giả (không dấu):**
    `node scripts/try.js search "hung"` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0.
14. **Tìm sách không có kết quả:**
    `node scripts/try.js search "khongtontai"` → `Không tìm thấy sách nào` → mã thoát 0.
15. **Lỗi tìm sách — thiếu từ khóa:**
    `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1.

## Ngoài phạm vi
- Không làm phân trang hay sắp xếp phức tạp cho kết quả tìm kiếm.
- Chưa làm lệnh thêm sách mới hoặc sửa tên sách (chị Ngọc tự sửa tệp).
- Không sửa `data/` khi chạy thử hoặc khi gặp lỗi đầu vào.
