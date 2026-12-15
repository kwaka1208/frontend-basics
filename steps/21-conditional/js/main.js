// ===========================================
// ほんだな（21章：条件で表示を切り替える・完成版）
// ルール：画面を直接さわらない。state を変えたら render() が画面を作り直す。
// ===========================================

import { showToast } from "./ui.js";
import { sortBooks } from "./utils.js";
import { loadBooks, saveBooks, clearBooks } from "./storage.js";
import { BookListArea, FilterTabs, StatsPanel } from "./components.js";

// --- 状態（state） ---
let state = {
  status: "loading", // "loading"（読み込み中） / "ready"（準備完了） / "error"（失敗）
  error: "",
  books: [],
  sort: "new",
  filter: "all", // "all" / "want" / "done"
  query: "", // 検索の文字
};

function setState(changes) {
  state = { ...state, ...changes };
  render();
}

// --- state から計算で求められるもの（わざわざ state に入れない） ---
function getVisibleBooks() {
  const query = state.query.trim();
  const filtered = state.books.filter((book) => {
    const matchFilter = state.filter === "all" || book.status === state.filter;
    const matchQuery =
      query === "" || book.title.includes(query) || book.author.includes(query);
    return matchFilter && matchQuery;
  });
  return sortBooks(filtered, state.sort);
}

function getCounts() {
  const done = state.books.filter((book) => book.status === "done").length;
  return { all: state.books.length, want: state.books.length - done, done };
}

// --- state から画面を作る ---
const filterTabs = document.querySelector("#filter-tabs");
const bookList = document.querySelector("#book-list");
const statsPanel = document.querySelector("#stats-panel");

function render() {
  filterTabs.innerHTML = FilterTabs({ filter: state.filter, counts: getCounts() });
  bookList.innerHTML = BookListArea({
    status: state.status,
    error: state.error,
    books: getVisibleBooks(),
    totalCount: state.books.length,
  });
  statsPanel.innerHTML = StatsPanel({ books: state.books });
}

// --- 本のデータを変える操作 ---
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

// --- カードのボタン（イベントの委任） ---
bookList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button === null) {
    return;
  }

  const id = Number(button.dataset.id);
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

// --- 絞り込み・検索・並び順 ---
filterTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (button !== null) {
    setState({ filter: button.dataset.filter });
  }
});

document.querySelector("#search").addEventListener("input", (event) => {
  setState({ query: event.target.value });
});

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
  render(); // まずは「読み込み中」を表示する
  try {
    const books = await loadBooks();
    setState({ status: "ready", books });
  } catch (error) {
    setState({ status: "error", error: error.message });
  }
}

init();
