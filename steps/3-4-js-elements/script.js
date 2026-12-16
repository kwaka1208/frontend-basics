// ===========================================
// ほんだな（13章：要素を追加・削除し、属性を操作する）
// ===========================================

// --- ダークモードの切り替え（11章） ---
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("theme-dark");
  if (document.documentElement.classList.contains("theme-dark")) {
    themeToggle.textContent = "ライトモード";
  } else {
    themeToggle.textContent = "ダークモード";
  }
});

// --- カードの見た目を「読んだ／読みたい」に合わせる ---
function updateCard(card) {
  const isDone = card.classList.contains("is-done");
  const badge = card.querySelector(".badge");
  const icon = card.querySelector(".book-icon");
  const toggleButton = card.querySelector(".toggle-done");

  badge.textContent = isDone ? "読んだ" : "読みたい";
  toggleButton.textContent = isDone ? "読みたいに戻す" : "読んだ！";

  // 属性を書き換える
  icon.src = isDone ? "images/book-open.svg" : "images/book-closed.svg";
  toggleButton.setAttribute("aria-pressed", String(isDone));
}

// --- 1枚のカードに、ボタンの動きを取りつける ---
function setupCard(card) {
  const toggleButton = card.querySelector(".toggle-done");
  const deleteButton = card.querySelector(".delete-book");

  toggleButton.addEventListener("click", () => {
    card.classList.toggle("is-done");
    updateCard(card);
  });

  deleteButton.addEventListener("click", () => {
    const title = card.querySelector(".book-title").textContent;
    // confirm は「OK」なら true、「キャンセル」なら false を返す
    if (confirm(`「${title}」を削除しますか？`)) {
      card.remove(); // 要素をページから取り除く
    }
  });
}

// 最初から HTML に書いてあるカードに、動きを取りつける
document.querySelectorAll(".book").forEach((card) => {
  setupCard(card);
});

// --- 新しいカードを組み立てる ---
function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book";
  if (book.status === "done") {
    card.classList.add("is-done");
  }

  const icon = document.createElement("img");
  icon.className = "book-icon";
  icon.alt = "";
  icon.width = 40;
  icon.height = 40;

  const title = document.createElement("h3");
  title.className = "book-title";
  title.textContent = book.title;

  const author = document.createElement("p");
  author.className = "book-author";
  author.textContent = book.author || "著者不明";

  const meta = document.createElement("p");
  meta.className = "book-meta";
  const badge = document.createElement("span");
  badge.className = "badge";
  meta.append(badge);
  if (book.status === "done") {
    const stars = document.createElement("span");
    stars.className = "stars";
    stars.textContent = " " + "★".repeat(book.rating) + "☆".repeat(5 - book.rating);
    meta.append(stars);
  }

  const actions = document.createElement("p");
  actions.className = "book-actions";
  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.className = "button-small toggle-done";
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "button-small delete-book";
  deleteButton.textContent = "削除";
  actions.append(toggleButton, deleteButton);

  card.append(icon, title, author, meta);

  // メモがあるときだけ、開け閉めできる部分をつける
  if (book.memo !== "") {
    const details = document.createElement("details");
    details.className = "book-memo";
    const summary = document.createElement("summary");
    summary.textContent = "メモを見る";
    const memo = document.createElement("p");
    memo.textContent = book.memo;
    details.append(summary, memo);
    card.append(details);
  }

  card.append(actions);

  updateCard(card);
  setupCard(card);
  return card;
}

// --- メモの文字数を数える（12章） ---
const memoInput = document.querySelector("#memo");
const memoCount = document.querySelector("#memo-count");

memoInput.addEventListener("input", () => {
  const length = memoInput.value.length;
  memoCount.textContent = `${length} / 200`;
  memoCount.classList.toggle("is-over", length > 180);
});

// --- タイトルが空のあいだは「追加する」を押せなくする ---
const titleInput = document.querySelector("#title");
const submitButton = document.querySelector("#submit-button");

titleInput.addEventListener("input", () => {
  // trim() は前後の空白を取り除く。空白だけのタイトルも「空」とみなす
  submitButton.disabled = titleInput.value.trim() === "";
});

// --- 「追加する」が押されたとき ---
const form = document.querySelector("#book-form");
const formMessage = document.querySelector("#form-message");
const bookList = document.querySelector(".book-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // 入力された値を、1冊分のデータ（オブジェクト）にまとめる
  const book = {
    title: titleInput.value.trim(),
    author: document.querySelector("#author").value.trim(),
    status: form.elements.status.value,
    rating: Number(document.querySelector("#rating").value),
    memo: memoInput.value.trim(),
  };

  // カードを作って、一覧の先頭に入れる
  const card = createBookCard(book);
  bookList.prepend(card);

  formMessage.textContent = `「${book.title}」を追加しました。`;
  form.reset();
});

form.addEventListener("reset", () => {
  memoCount.textContent = "0 / 200";
  memoCount.classList.remove("is-over");
  submitButton.disabled = true;
});
