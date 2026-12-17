**Spec:** `docs/specs/library.md`

# Plan: Quản lý thư viện sách câu lạc bộ (`library`)

### Task 1: Lệnh `books` và tính số bản còn lại
**Files:**
- Create: `src/books.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData` (`src/store.js`).
- Produces: `availableCopies(book, loans)`, `formatBookLine(book, loans)`, `listBooks()` trong `src/books.js`; lệnh `books` trong `src/app.js`.

**Các bước:**
1. Tạo `src/books.js`, viết `availableCopies(book, loans)` tính `book.copies` trừ số phiếu có `book === book.code && return_date === null`.
2. Viết `formatBookLine(book, loans)` và `listBooks()` trả về mảng 8 dòng theo định dạng `<mã> | <tên> | <tác giả> | còn <còn>/<tổng>`.
3. Nối lệnh `books` vào `src/app.js`.
4. Dừng để người duyệt đọc diff.

Run: `node scripts/try.js books`
Expected: In đủ 8 dòng, dòng đầu `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát `0`.

---

### Task 2: Lệnh `borrow <mã sách> <mã bạn đọc>`
**Files:**
- Create: `src/loans.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `availableCopies` (Task 1), `readData`, `writeData` (`src/store.js`), `today`, `addDays`, `formatDate` (`src/dates.js`).
- Produces: `borrowBook(bookCode, readerCode)` trong `src/loans.js`; lệnh `borrow` trong `src/app.js`.

**Các bước:**
1. Tạo `src/loans.js`, viết `borrowBook(bookCode, readerCode)` chuẩn hóa mã (`trim().toUpperCase()`), kiểm tra đúng 6 điều kiện lỗi theo thứ tự trong `docs/contract.md`.
2. Nếu hợp lệ, sinh mã phiếu mới (`PM009` → `PM010`), ghi vào `loans.json` qua `writeData`, trả về câu xác nhận.
3. Nối lệnh `borrow` vào `src/app.js`.
4. Dừng để người duyệt đọc diff.

Run: `node scripts/try.js borrow S03 BD05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát `0`.

---

### Task 3: Lệnh `return <mã phiếu>` và `overdue`
**Files:**
- Modify: `src/loans.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData`, `writeData`, `today`, `diffDays`, `formatDate`.
- Produces: `returnBook(loanCode)` và `listOverdue()` trong `src/loans.js`; lệnh `return` và `overdue` trong `src/app.js`.

**Các bước:**
1. Thêm `returnBook(loanCode)` trong `src/loans.js`: kiểm tra phiếu tồn tại, chưa trả, cập nhật `return_date = today()`, ghi lại bằng `writeData`, tính số ngày trễ nếu `diffDays(loan.due_date, today()) > 0`.
2. Thêm `listOverdue()` trong `src/loans.js`: lọc phiếu `return_date === null && due_date < today()`, sắp xếp hạn sớm trước rồi theo mã phiếu.
3. Nối `return` và `overdue` vào `src/app.js`.
4. Dừng để người duyệt đọc diff.

Run: `node scripts/try.js return PM003` và `node scripts/try.js overdue`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` (mã thoát `0`) và `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` / `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` (mã thoát `0`).

---

### Task 4: Lệnh mở `search <từ khóa>`
**Files:**
- Modify: `src/books.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `formatBookLine` (Task 1).
- Produces: `searchBooks(keyword)` trong `src/books.js`; lệnh `search` trong `src/app.js`.

**Các bước:**
1. Thêm hàm chuẩn hóa chuỗi không dấu, chữ thường trong `src/books.js`.
2. Viết `searchBooks(keyword)` tìm trong `name` và `author`, trả về các dòng `formatBookLine` hoặc `['Không tìm thấy sách nào']`.
3. Nối lệnh `search` vào `src/app.js`, báo lỗi `Cách dùng: node src/app.js search <từ khóa>` (mã thoát `1`) nếu thiếu từ khóa.
4. Dừng để người duyệt đọc diff.

Run: `node scripts/try.js search "mang"` và `node scripts/try.js search "khongtontai"`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` (mã thoát `0`) và `Không tìm thấy sách nào` (mã thoát `0`).

---

### Task 5: Cập nhật `Cách dùng:`, `AGENTS.md` và kiểm tra toàn bộ
**Files:**
- Modify: `src/app.js`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: các lệnh đã nối ở Task 1–4.
- Produces: khối `Cách dùng:` đầy đủ và `AGENTS.md` cập nhật.

**Các bước:**
1. Bổ sung dòng `search <từ khóa>` vào khối `Cách dùng:` trong `src/app.js`.
2. Thêm `node scripts/try.js search "mang"` vào mục `## Lệnh` của `AGENTS.md`.
3. Chạy `npm test`.
4. Dừng để người duyệt đọc diff.

Run: `npm test`
Expected: `18/18` ca test hợp đồng qua, mã thoát `0`.
