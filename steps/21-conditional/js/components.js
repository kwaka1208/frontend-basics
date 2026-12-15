// ===========================================
// 画面の部品（コンポーネント）
// どれも「データを受け取って、HTML の文字を返す関数」
// ===========================================

import { escapeHTML } from "./utils.js";

// 星の数を表示する部品
export function Stars({ rating }) {
  return `<span class="stars" aria-label="5段階中${rating}">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>`;
}

// 状態のラベル
export function Badge({ status }) {
  return `<span class="badge">${status === "done" ? "読んだ" : "読みたい"}</span>`;
}

// メモ（開け閉めできる部分）
export function Memo({ text }) {
  return `
    <details class="book-memo">
      <summary>メモを見る</summary>
      <p>${escapeHTML(text)}</p>
    </details>
  `;
}

// 本1冊分のカード
export function BookCard({ book }) {
  const isDone = book.status === "done";
  return `
    <article class="book ${isDone ? "is-done" : ""}">
      <img class="book-icon" src="images/${isDone ? "book-open" : "book-closed"}.svg" alt="" width="40" height="40">
      <h3 class="book-title">${escapeHTML(book.title)}</h3>
      <p class="book-author">${escapeHTML(book.author || "著者不明")}</p>
      <p class="book-meta">
        ${Badge({ status: book.status })}
        ${isDone ? Stars({ rating: book.rating }) : ""}
        ${book.finished ? `<span class="finished">${escapeHTML(book.finished)} 読了</span>` : ""}
      </p>
      ${book.memo ? Memo({ text: book.memo }) : ""}
      <p class="book-actions">
        <button type="button" class="button-small" data-action="toggle" data-id="${book.id}" aria-pressed="${isDone}">
          ${isDone ? "読みたいに戻す" : "読んだ！"}
        </button>
        <button type="button" class="button-small" data-action="delete" data-id="${book.id}">削除</button>
      </p>
    </article>
  `;
}

// 本の一覧（BookCard を並べるだけ）
export function BookList({ books }) {
  return books.map((book) => BookCard({ book })).join("");
}

// メッセージ（読み込み中・エラー・空っぽのとき）
export function Message({ text, isError = false }) {
  return `<p class="list-message ${isError ? "is-error" : ""}">${escapeHTML(text)}</p>`;
}

// 一覧の場所に何を出すかを、状態によって切り替える（条件付きレンダリング）
export function BookListArea({ status, error, books, totalCount }) {
  if (status === "loading") {
    return Message({ text: "読み込み中…" });
  }
  if (status === "error") {
    return Message({ text: error, isError: true });
  }
  if (totalCount === 0) {
    return Message({ text: "まだ本がありません。「本を追加」から登録しましょう。" });
  }
  if (books.length === 0) {
    return Message({ text: "条件に合う本がありません。" });
  }
  return BookList({ books });
}

// 絞り込みボタン
const FILTERS = [
  { value: "all", label: "すべて" },
  { value: "want", label: "読みたい" },
  { value: "done", label: "読んだ" },
];

export function FilterTabs({ filter, counts }) {
  return FILTERS.map(
    (item) => `
      <button type="button" class="button-small" data-filter="${item.value}" aria-pressed="${item.value === filter}">
        ${item.label}<span class="count">${counts[item.value]}</span>
      </button>
    `
  ).join("");
}

// 記録（state.books から計算して表示する）
export function StatsPanel({ books }) {
  const doneBooks = books.filter((book) => book.status === "done");
  const wantCount = books.length - doneBooks.length;
  const rated = doneBooks.filter((book) => book.rating > 0);
  const average =
    rated.length === 0
      ? "-"
      : (rated.reduce((sum, book) => sum + book.rating, 0) / rated.length).toFixed(1);

  // 読み終えた日を「2026-01」のような月ごとに数える
  const byMonth = {};
  doneBooks.forEach((book) => {
    if (book.finished) {
      const month = book.finished.slice(0, 7);
      byMonth[month] = (byMonth[month] || 0) + 1;
    }
  });
  const months = Object.keys(byMonth).sort();

  return `
    <div class="stats-cards">
      <p class="stat"><span class="stat-number">${doneBooks.length}</span>読んだ本</p>
      <p class="stat"><span class="stat-number">${wantCount}</span>読みたい本</p>
      <p class="stat"><span class="stat-number">${average}</span>平均の評価</p>
    </div>
    ${
      months.length === 0
        ? ""
        : `<table class="stats-table">
            <caption>月ごとの読んだ本の数</caption>
            <thead><tr><th scope="col">月</th><th scope="col">冊数</th></tr></thead>
            <tbody>
              ${months
                .map((month) => `<tr><th scope="row">${escapeHTML(month)}</th><td>${byMonth[month]}</td></tr>`)
                .join("")}
            </tbody>
          </table>`
    }
  `;
}
