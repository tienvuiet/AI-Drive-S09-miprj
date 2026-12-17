# Quy ước repo: Thư viện sách (library)

## Lệnh
- Chạy test hợp đồng: `npm test`
- Chạy thử trên bản sao dữ liệu: `node scripts/try.js books`
- Xem quá hạn: `node scripts/try.js overdue`
- Tìm sách theo từ khóa: `node scripts/try.js search "mang"`

## Cấu trúc thư mục
- `src/app.js`: đọc đối số dòng lệnh, điều phối lệnh, in kết quả và đặt mã thoát
- `src/store.js`: `readData(name)` và `writeData(name, data)` đọc/ghi JSON
- `src/dates.js`: `today()`, `addDays()`, `diffDays()`, `formatDate()`
- `data/`: `books.json`, `readers.json`, `loans.json`
- `docs/contract.md`: hợp đồng 4 lệnh cố định
- `docs/specs/`, `docs/plans/`: spec và plan của dự án
- `test/contract.test.js`: bộ test hợp đồng

## Quy ước code
- Node.js thuần, CommonJS (`require`, `module.exports`)
- Đọc và ghi dữ liệu chỉ qua `readData` và `writeData` trong `src/store.js`
- Ngày hiện tại lấy qua `today()` trong `src/dates.js`
- Câu in ra, câu lỗi và mã thoát phải đúng từng chữ theo `docs/contract.md`
- Thành công in bằng `console.log` (mã thoát 0); lỗi người dùng in bằng `console.error` (mã thoát 1)

## Không được làm
- Không sửa tay các tệp trong `data/`
- Không sửa `test/contract.test.js` và `docs/contract.md`
- Không cài thêm gói npm
- Không tự `git commit` khi làm từng task
