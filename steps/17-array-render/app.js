// ===========================================
// ほんだな（17章：配列からリストを作る）
// ===========================================

// --- 本のデータ（配列の中に、1冊ずつオブジェクトが入っている） ---
const books = [
  {
    id: 1,
    title: "吾輩は猫である",
    author: "夏目漱石",
    status: "done",
    rating: 4,
    finished: "2026-01-12",
    memo: "猫の目から見た人間たちが、まじめなのにどこかおかしい。",
  },
  {
    id: 2,
    title: "銀河鉄道の夜",
    author: "宮沢賢治",
    status: "done",
    rating: 5,
    finished: "2026-02-03",
    memo: "夜空を走る列車の場面が、とにかくきれい。",
  },
  {
    id: 3,
    title: "走れメロス",
    author: "太宰治",
    status: "want",
    rating: 0,
    finished: "",
    memo: "",
  },
  {
    id: 4,
    title: "羅生門",
    author: "芥川龍之介",
    status: "want",
    rating: 0,
    finished: "",
    memo: "",
  },
  {
    id: 5,
    title: "注文の多い料理店",
    author: "宮沢賢治",
    status: "done",
    rating: 3,
    finished: "2026-03-20",
    memo: "店の「注文」が、だんだんあやしくなっていくのがこわい。",
  },
];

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
  renderBooks(); // 2. データから画面を作り直す

  formMessage.textContent = `「${book.title}」を追加しました。`;
  showToast(`「${book.title}」を追加しました`); // ui.js で作った関数
  form.reset();
});

form.addEventListener("reset", () => {
  memoCount.textContent = "0 / 200";
  memoCount.classList.remove("is-over");
  submitButton.disabled = true;
});

// 最初に1回、画面を作る
renderBooks();
