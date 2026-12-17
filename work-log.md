# Nhật ký Mini project 1

Đề đã chọn (`library`, `expenses` hoặc `room-booking`): library
Bản Antigravity: 1.107.0
Mô hình agent đã dùng: Gemini 4 Hydrogen
Preset quyền (Settings > General > Global Permissions > Permission preset): Request Review
Hết hạn mức (nếu có, ghi từ lượt nào, phần nào tự làm): Không

## 1. Nhật ký làm việc với agent (AI-2)

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Gửi lời giao mở hỏi đáp | Hỏi: "Chị Ngọc cần tìm sách theo những thông tin nào và gõ thế nào?" | Tìm theo tên sách và tác giả |
| 2 | Brainstorm | Trả lời theo tin nhắn chị Ngọc | Hỏi: "Có hỗ trợ gõ không dấu, chữ thường không?" | Hỗ trợ không dấu, chữ thường |
| 3 | Brainstorm | Trả lời theo tin nhắn chị Ngọc | Hỏi: "Kết quả tìm kiếm cần hiện thêm số bản còn không?" | Hiển thị kèm số bản còn (`còn x/y`) |
| 4 | Brainstorm | Xác nhận thiết kế, ghi spec | Trình bày thiết kế lệnh `search <từ khóa>`. "Điều gì sai hoặc còn thiếu?" Đã ghi `docs/specs/library.md`. | Chốt lệnh `search`, không phân trang |
| 5 | Plan | Gửi lời giao lập plan | Đã ghi `docs/plans/library.md` gồm 5 task nhỏ. | Chốt plan 5 task |
| 6 | Task 1 | Giao làm Task 1 | Đã tạo `src/books.js` và nối `books` vào `src/app.js`. | |
| 7 | Task 2 | Giao làm Task 2 | Đã tạo `src/loans.js` và nối `borrow` vào `src/app.js`. | |
| 8 | Task 3 | Giao làm Task 3 | Đã thêm `returnBook`, `listOverdue` vào `src/loans.js` và nối vào `src/app.js`. | |
| 9 | Task 4 | Giao làm Task 4 | Đã thêm `searchBooks` vào `src/books.js` và nối `search` vào `src/app.js`. | |
| 10 | Task 5 | Giao làm Task 5 | Đã cập nhật `USAGE` trong `src/app.js` và `AGENTS.md`. | |

## 2. Duyệt spec và plan (AI-0)

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | Tiêu chí 4 lệnh hợp đồng | Giữ | Khớp từng chữ với `docs/contract.md` |
| 2 | Spec | Tiêu chí lệnh `search` | Giữ | Đủ tìm theo tên, tác giả, không có kết quả, thiếu từ khóa |
| 3 | Plan | Thứ tự phụ thuộc Task 1–5 | Giữ | Task 1 tạo `src/books.js` trước Task 2 (`src/loans.js`) |
| 4 | Plan | Lệnh `Run:` và `Expected:` | Giữ | Mỗi task đều có lệnh chạy thử cụ thể, không có bước `git commit` |

## 3. Kiểm từng task (AI-0)

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 | `86a45b9` | Agent | `node scripts/try.js books` | In đủ 8 dòng S01–S08, mã thoát 0 | Giữ | Đúng định dạng hợp đồng |
| Task 2 | `ba87859` | Agent | `node scripts/try.js borrow S03 BD05` | `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0 | Giữ | Kiểm đủ 6 lỗi theo thứ tự |
| Task 3 | `5c684cd` | Agent | `node scripts/try.js return PM003` | Trả trễ 8 ngày, mã thoát 0 | Sửa | Sửa `diffDays` thành `daysBetween` theo `src/dates.js` |
| Task 4 | `8e9dc2a` | Agent | `node scripts/try.js search "mang"` | Ra S03 (`còn 2/3`), mã thoát 0 | Giữ | Hỗ trợ không dấu, chữ thường |
| Task 5 | `f78f2fa` | Agent | `npm test` | 18/18 ca test hợp đồng qua | Giữ | Đã cập nhật `USAGE` và `AGENTS.md` |

## 4. Yêu cầu đã gửi

### Lượt 1
Mình muốn hỏi đáp trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/contract.md (giữ nguyên, không đổi) và file quy ước AGENTS.md. Yêu cầu của chị Ngọc: "Thư viện câu lạc bộ đang ghi mượn trả bằng sổ tay, cuối tuần chị dò sổ mới biết ai giữ sách quá hạn. Em làm giúp chị chương trình mượn, trả sách theo quy định của câu lạc bộ. À, các bạn hay nhắn hỏi thư viện có sách về chủ đề này chủ đề kia không, chị toàn phải mở sổ dò từng dòng."
Hãy đọc dự án rồi hỏi mình từng câu một về phần chưa rõ, mỗi câu kèm vài phương án và phương án bạn khuyên. Dừng lại chờ mình trả lời; mình trả lời ngắn.
Khi đã đủ, nêu các cách làm kèm đề xuất để mình chọn, rồi trình bày lại thiết kế; cuối phần trình bày hỏi "Điều gì sai hoặc còn thiếu?".
Chỉ khi mình xác nhận mới ghi spec vào docs/specs/library.md. Dưới tiêu đề ghi một dòng "Người duyệt: (chờ) · Trạng thái: chờ duyệt". Ba mục: User story ("Là ..., mình muốn ..., để ..."); Tiêu chí chấp nhận (đánh số; mỗi tiêu chí ghi lệnh node scripts/try.js trong dấu backtick → kết quả in ra đúng từng chữ trong dấu backtick → mã thoát; có cả trường hợp lỗi); Ngoài phạm vi.
Không sửa tệp nào khác, không commit. Ghi spec xong thì dừng, chưa lập plan.

### Lượt 2
Chị Ngọc: Các bạn hỏi kiểu "có sách nào về mạng không", "có sách của thầy Hùng không". Chị cần gõ một chữ là ra.

### Lượt 3
Chị Ngọc: Nhiều bạn gõ không dấu, gõ chữ thường.

### Lượt 4
Đúng rồi, không thiếu gì. Ghi spec.

### Lượt 5
Lập plan cho spec đã duyệt docs/specs/library.md (mình đã sửa trực tiếp trong tệp và đã commit). Đọc lại spec, docs/contract.md và AGENTS.md rồi lưu plan vào docs/plans/library.md.
Đầu plan ghi một dòng **Spec:** `docs/specs/library.md`. Chia thành các task nhỏ, mỗi task có tiêu đề "### Task N: tên", mục **Files:** (Create hoặc Modify từng tệp), mục **Interfaces:** (Consumes chỉ nhắc task đứng trước; Produces), rồi các bước. Task nào cũng có dòng Run: với lệnh trong dấu backtick và dòng Expected: với kết quả cụ thể; không viết "chạy ổn", "đảm bảo...". Mỗi tiêu chí của spec phải có lệnh kiểm ở một task nào đó. Bước cuối của mỗi task là dừng để mình đọc diff, không có bước commit.
Không viết mã, không sửa tệp nào khác, không commit. Viết plan xong thì dừng, chưa làm theo plan.

### Lượt 6
Làm Task 1 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 7
Làm Task 2 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 8
Làm Task 3 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 9
Làm Task 4 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 10
Làm Task 5 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
