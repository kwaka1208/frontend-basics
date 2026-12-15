// ===========================================
// ほんだな（20章：データと画面を同期させる）
// ルール：画面を直接さわらない。state を変えたら render() が画面を作り直す。
// ===========================================

import { showToast } from "./ui.js";
import { escapeHTML, sortBooks } from "./utils.js";
import { loadBooks, saveBooks, clearBooks } from "./storage.js";
import { BookList } from "./components.js";

// --- 状態（state）：画面を作るのに必要なデータを、1か所にまとめる ---
let state = {
  books: [],
  sort: "new",
};

// --- state を変える唯一の入り口 ---
function setState(changes) {
  state = { ...state, ...changes }; // 今の state に、変更分を上書きした新しい state を作る
  render(); // state が変わったら、必ず描き直す
}

// --- state から画面を作る ---
const bookList = document.querySelector("#book-list");

function render() {
  bookList.innerHTML = BookList({ books: sortBooks(state.books, state.sort) });
}

// --- 本のデータを変える操作（すべて「新しい配列」を作って setState する） ---
function updateBooks(newBooks) {
  setState({ books: newBooks });
  saveBooks(newBooks);
}

function addBook(book) {
  updateBooks([...state.books, book]);
}

function toggleBook(id) {
  updateBooks(
    state.books.map((book) =>
      book.id === id
        ? { ...book, status: book.status === "done" ? "want" : "done" }
        : book
    )
  );
}

function deleteBook(id) {
  updateBooks(state.books.filter((book) => book.id !== id));
}

// --- カードのボタン：一覧全体で1つだけクリックを待つ（イベントの委任） ---
bookList.addEventListener("click", (event) => {
  // クリックされた場所から、data-action を持つボタンを探す
  const button = event.target.closest("[data-action]");
  if (button === null) {
    return; // ボタン以外がクリックされたときは何もしない
  }

  const id = Number(button.dataset.id); // data-id="..." の値
  const book = state.books.find((item) => item.id === id);

  if (button.dataset.action === "toggle") {
    toggleBook(id);
  } else if (button.dataset.action === "delete") {
    if (confirm(`「${book.title}」を削除しますか？`)) {
      deleteBook(id);
      showToast(`「${book.title}」を削除しました`);
    }
  }
});

// --- 並び順 ---
document.querySelector("#sort").addEventListener("change", (event) => {
  setState({ sort: event.target.value });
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

  addBook(book);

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
    const books = await loadBooks();
    setState({ books }); // { books: books } の省略形
  } catch (error) {
    bookList.innerHTML = `<p class="list-message is-error">${escapeHTML(error.message)}</p>`;
  }
}

init();
