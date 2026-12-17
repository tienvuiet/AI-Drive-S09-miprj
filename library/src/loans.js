const { readData, writeData } = require('./store');
const { today, addDays, daysBetween, formatDate } = require('./dates');
const { availableCopies } = require('./books');

function nextLoanCode(loans) {
  let maxNum = 0;
  for (const loan of loans) {
    const m = /^PM(\d+)$/.exec(loan.code);
    if (m) {
      const n = Number(m[1]);
      if (n > maxNum) maxNum = n;
    }
  }
  return 'PM' + String(maxNum + 1).padStart(3, '0');
}

function borrowBook(rawBookCode, rawReaderCode) {
  const trimmedBook = String(rawBookCode || '').trim();
  const trimmedReader = String(rawReaderCode || '').trim();
  if (!trimmedBook || !trimmedReader) {
    return { code: 1, errors: ['Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>'] };
  }

  const bookCode = trimmedBook.toUpperCase();
  const readerCode = trimmedReader.toUpperCase();
  const books = readData('books');
  const readers = readData('readers');
  const loans = readData('loans');

  const book = books.find((b) => b.code === bookCode);
  if (!book) {
    return { code: 1, errors: [`Không có sách ${trimmedBook}`] };
  }

  const reader = readers.find((r) => r.code === readerCode);
  if (!reader) {
    return { code: 1, errors: [`Không có bạn đọc ${trimmedReader}`] };
  }

  const currentDay = today();
  const activeReaderLoans = loans.filter(
    (l) => l.reader === reader.code && l.return_date === null
  );

  if (activeReaderLoans.some((l) => l.due_date < currentDay)) {
    return { code: 1, errors: [`${reader.code} có sách quá hạn, cần trả trước khi mượn`] };
  }

  if (activeReaderLoans.length >= 3) {
    return { code: 1, errors: [`${reader.code} đang mượn 3 cuốn, không mượn thêm được`] };
  }

  if (availableCopies(book, loans) <= 0) {
    return { code: 1, errors: [`Sách ${book.code} đã hết bản`] };
  }

  const newCode = nextLoanCode(loans);
  const dueDate = addDays(currentDay, 14);
  loans.push({
    code: newCode,
    book: book.code,
    reader: reader.code,
    borrow_date: currentDay,
    due_date: dueDate,
    return_date: null,
  });
  writeData('loans', loans);

  return {
    code: 0,
    lines: [`Đã tạo phiếu ${newCode}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(dueDate)}`],
  };
}

function returnBook(rawLoanCode) {
  const trimmed = String(rawLoanCode || '').trim();
  if (!trimmed) {
    return { code: 1, errors: ['Cách dùng: node src/app.js return <mã phiếu>'] };
  }

  const loanCode = trimmed.toUpperCase();
  const loans = readData('loans');
  const loan = loans.find((l) => l.code === loanCode);
  if (!loan) {
    return { code: 1, errors: [`Không có phiếu ${trimmed}`] };
  }

  if (loan.return_date !== null) {
    return { code: 1, errors: [`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`] };
  }

  const currentDay = today();
  loan.return_date = currentDay;
  writeData('loans', loans);

  const lateDays = daysBetween(loan.due_date, currentDay);
  const suffix = lateDays > 0 ? ` (trễ ${lateDays} ngày)` : '';
  return {
    code: 0,
    lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`],
  };
}

function listOverdue() {
  const currentDay = today();
  const loans = readData('loans');
  const overdue = loans
    .filter((l) => l.return_date === null && l.due_date < currentDay)
    .sort((a, b) => a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code));

  if (overdue.length === 0) {
    return { code: 0, lines: ['Không có phiếu quá hạn'] };
  }

  const lines = overdue.map((l) => {
    const lateDays = daysBetween(l.due_date, currentDay);
    return `${l.code} | ${l.book} | ${l.reader} | hạn ${formatDate(l.due_date)} | trễ ${lateDays} ngày`;
  });
  return { code: 0, lines };
}

module.exports = { borrowBook, returnBook, listOverdue };
