// ===========================================
// ほんだな（18章：データを読み込んで、保存する）
// ===========================================

// --- 本のデータ（配列の中に、1冊ずつオブジェクトが入っている） ---
// --- 本のデータ ---
// 18章から、データはファイル（data/books.json）から読み込む。
// 読み込みが終わるまでは空っぽ。
let books = [];

// --- 文字を HTML に埋め込んでも安全な形に変える ---
// 例：「<b>」という文字を、タグではなくただの文字として表示させる
function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// --- 並び順に合わせて、配列を並べ替えたコピーを作る ---
function sortBooks(list, sortType) {
  const copied = [...list]; // 元の配列を変えないように、コピーしてから並べ替える
  if (sortType === "title") {
    copied.sort((a, b) => a.title.localeCompare(b.title, "ja"));
  } else if (sortType === "rating") {
    copied.sort((a, b) => b.rating - a.rating);
  } else {
    copied.sort((a, b) => b.id - a.id); // id が大きい＝あとから追加した本
  }
  return copied;
}

// --- 配列の中身を、HTML にして画面に並べる ---
const bookList = document.querySelector("#book-list");
const sortSelect = document.querySelector("#sort");

function renderBooks() {
  const sorted = sortBooks(books, sortSelect.value);

  // map で「1冊のデータ」を「1枚のカードの HTML」に変換し、join でつなげる
  const html = sorted
    .map((book) => {
      const isDone = book.status === "done";
      return `
        <article class="book ${isDone ? "is-done" : ""}">
          <img class="book-icon" src="images/${isDone ? "book-open" : "book-closed"}.svg" alt="" width="40" height="40">
          <h3 class="book-title">${escapeHTML(book.title)}</h3>
          <p class="book-author">${escapeHTML(book.author || "著者不明")}</p>
          <p class="book-meta">
            <span class="badge">${isDone ? "読んだ" : "読みたい"}</span>
            ${isDone ? `<span class="stars">${"★".repeat(book.rating)}${"☆".repeat(5 - book.rating)}</span>` : ""}
            ${book.finished ? `<span class="finished">${escapeHTML(book.finished)} 読了</span>` : ""}
          </p>
          ${
            book.memo
              ? `<details class="book-memo">
                  <summary>メモを見る</summary>
                  <p>${escapeHTML(book.memo)}</p>
                </details>`
              : ""
          }
        </article>
      `;
    })
    .join("");

  bookList.innerHTML = html;
}

// 並び順が変わったら、描き直す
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

// --- 本を追加する：配列にデータを足して、描き直す ---
const form = document.querySelector("#book-form");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const book = {
    id: Date.now(), // 今の時刻（ミリ秒）を、かぶらない番号として使う
    title: titleInput.value.trim(),
    author: document.querySelector("#author").value.trim(),
    status: form.elements.status.value,
    rating: Number(document.querySelector("#rating").value),
    finished: document.querySelector("#finished").value,
    memo: memoInput.value.trim(),
  };

  books.push(book); // 1. データを変える
  saveBooks(); // 2. データを保存する
  renderBooks(); // 3. データから画面を作り直す

  formMessage.textContent = `「${book.title}」を追加しました。`;
  showToast(`「${book.title}」を追加しました`); // ui.js で作った関数
  form.reset();
});

form.addEventListener("reset", () => {
  memoCount.textContent = "0 / 200";
  memoCount.classList.remove("is-over");
  submitButton.disabled = true;
});

// --- データの読み込みと保存 ---
const STORAGE_KEY = "hondana-books"; // 保存するときの名前

// ブラウザに保存してあればそれを、なければファイルを読み込む
async function loadBooks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    return JSON.parse(saved); // 文字 → 配列に戻す
  }

  // fetch でファイルを取りに行き、届くまで await で待つ
  const response = await fetch("data/books.json");
  if (!response.ok) {
    throw new Error(`データを読み込めませんでした（${response.status}）`);
  }
  return await response.json(); // JSON の文字 → 配列に変換
}

// 今の books をブラウザに保存する
function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books)); // 配列 → 文字にして保存
}

// 「最初のデータに戻す」ボタン
document.querySelector("#reset-data").addEventListener("click", () => {
  if (confirm("追加した本を消して、最初のデータに戻しますか？")) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload(); // ページを読み込み直す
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
