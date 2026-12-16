// ===========================================
// ほんだな（12章：フォームの入力を受け取る）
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

// --- 「読んだ！」ボタン（11章） ---
const toggleButtons = document.querySelectorAll(".toggle-done");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".book");
    const badge = card.querySelector(".badge");
    card.classList.toggle("is-done");
    if (card.classList.contains("is-done")) {
      badge.textContent = "読んだ";
      button.textContent = "読みたいに戻す";
    } else {
      badge.textContent = "読みたい";
      button.textContent = "読んだ！";
    }
  });
});

// --- メモの文字数を数える ---
const memoInput = document.querySelector("#memo");
const memoCount = document.querySelector("#memo-count");

// input イベントは、1文字入力するたびに起きる
memoInput.addEventListener("input", () => {
  const length = memoInput.value.length; // 入力欄の中身は value で読む
  memoCount.textContent = `${length} / 200`; // 画面の文字は textContent で書く

  // 残り20文字を切ったら色を変える
  memoCount.classList.toggle("is-over", length > 180);
});

// --- 「追加する」が押されたとき ---
const form = document.querySelector("#book-form");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  // フォームの本来の動き（ページを読み込み直す）を止める
  event.preventDefault();

  // 入力された値を読み取る
  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const status = form.elements.status.value; // ラジオボタンは、選ばれているものの value
  const rating = Number(document.querySelector("#rating").value); // 文字を数に変える

  // 読み取った値で、メッセージを組み立てて表示する
  const statusText = status === "done" ? "読んだ" : "読みたい";
  const authorText = author === "" ? "著者不明" : author;
  formMessage.textContent =
    `「${title}」（${authorText}）を「${statusText}」・評価${rating}で受け付けました。`;
});

// 「入力を消す」が押されたら、メッセージと文字数も元に戻す
form.addEventListener("reset", () => {
  formMessage.textContent = "";
  memoCount.textContent = "0 / 200";
  memoCount.classList.remove("is-over");
});
