// ===========================================
// ほんだな（11章：クラスを切り替えて見た目を変える）
// ===========================================

// --- ダークモードの切り替え ---

// 1. 操作したい要素を探して、変数に入れておく
const themeToggle = document.querySelector("#theme-toggle");

// 2. 「クリックされたら、この関数を実行して」とお願いする
themeToggle.addEventListener("click", () => {
  // <html> 要素に theme-dark クラスをつけたり外したりする
  document.documentElement.classList.toggle("theme-dark");

  // 今の状態に合わせて、ボタンの文字も変える
  if (document.documentElement.classList.contains("theme-dark")) {
    themeToggle.textContent = "ライトモード";
  } else {
    themeToggle.textContent = "ダークモード";
  }
});

// --- 「読んだ！」ボタン ---

// .toggle-done のボタンは複数あるので、querySelectorAll で全部集める
const toggleButtons = document.querySelectorAll(".toggle-done");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // ボタンを含んでいるカード（article）を探す
    const card = button.closest(".book");
    const badge = card.querySelector(".badge");

    // カードの is-done クラスを切り替える
    card.classList.toggle("is-done");

    // クラスの有無に合わせて、文字を書き換える
    if (card.classList.contains("is-done")) {
      badge.textContent = "読んだ";
      button.textContent = "読みたいに戻す";
    } else {
      badge.textContent = "読みたい";
      button.textContent = "読んだ！";
    }
  });
});
