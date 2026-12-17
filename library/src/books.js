const { readData } = require('./store');

function availableCopies(book, loans) {
  const activeCount = loans.filter(
    (loan) => loan.book === book.code && loan.return_date === null
  ).length;
  return book.copies - activeCount;
}

function formatBookLine(book, loans) {
  const avail = availableCopies(book, loans);
  return `${book.code} | ${book.name} | ${book.author} | còn ${avail}/${book.copies}`;
}

function listBooks() {
  const books = readData('books');
  const loans = readData('loans');
  return books.map((book) => formatBookLine(book, loans));
}

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

function searchBooks(rawKeyword) {
  const keyword = normalizeText(rawKeyword);
  if (!keyword) {
    return { code: 1, errors: ['Cách dùng: node src/app.js search <từ khóa>'] };
  }
  const books = readData('books');
  const loans = readData('loans');
  const matched = books.filter(
    (b) => normalizeText(b.name).includes(keyword) || normalizeText(b.author).includes(keyword)
  );
  if (matched.length === 0) {
    return { code: 0, lines: ['Không tìm thấy sách nào'] };
  }
  return { code: 0, lines: matched.map((b) => formatBookLine(b, loans)) };
}

module.exports = { availableCopies, formatBookLine, listBooks, searchBooks };
