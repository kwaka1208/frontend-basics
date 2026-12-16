// ===========================================
// ほんだな（19章：関数で部品を作る）
// ここがプログラムの入り口。部品や道具は、ほかのファイルから import する。
// ===========================================

import { showToast } from "./ui.js";
import { escapeHTML, sortBooks } from "./utils.js";
import { loadBooks, saveBooks, clearBooks } from "./storage.js";
import { BookList } from "./components.js";

let books = [];

// --- 画面を作る ---
const bookList = document.querySelector("#book-list");
const sortSelect = document.querySelector("#sort");

function renderBooks() {
  bookList.innerHTML = BookList({ books: sortBooks(books, sortSelect.value) });
}

sortSelect.addEventListener("change", () => {
  renderBooks();
});

// --- メモの文字数（12章） ---
const memoInput = document.querySelector("#memo");
const memoCount = document.querySelector("#memo-count");

memoInput.addEventListener("input", () => {
  const length = memoInput.value.length;
  memoCount.textContent = `${length} / 200`;
  memoCount.classList.toggle("is-over", length > 180);
});

// --- タイトルが空なら追加できない（13章） ---
const titleInput = document.querySelector("#title");
const submitButton = document.querySelector("#submit-button");

titleInput.addEventListener("input", () => {
  submitButton.disabled = titleInput.value.trim() === "";
});

// --- 本を追加する ---
const form = document.querySelector("#book-form");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const book = {
    id: Date.now(),
    title: titleInput.value.trim(),
    author: document.querySelector("#author").value.trim(),
    status: form.elements.status.value,
    rating: Number(document.querySelector("#rating").value),
    finished: document.querySelector("#finished").value,
    memo: memoInput.value.trim(),
  };

  books.push(book);
  saveBooks(books);
  renderBooks();

  formMessage.textContent = `「${book.title}」を追加しました。`;
  showToast(`「${book.title}」を追加しました`);
  form.reset();
});

form.addEventListener("reset", () => {
  memoCount.textContent = "0 / 200";
  memoCount.classList.remove("is-over");
  submitButton.disabled = true;
});

// --- 最初のデータに戻す ---
document.querySelector("#reset-data").addEventListener("click", () => {
  if (confirm("追加した本を消して、最初のデータに戻しますか？")) {
    clearBooks();
    location.reload();
  }
});

// --- ページを開いたときの流れ ---
async function init() {
  bookList.innerHTML = '<p class="list-message">読み込み中…</p>';
  try {
    books = await loadBooks();
    renderBooks();
  } catch (error) {
    bookList.innerHTML = `<p class="list-message is-error">${escapeHTML(error.message)}</p>`;
  }
}

init();
