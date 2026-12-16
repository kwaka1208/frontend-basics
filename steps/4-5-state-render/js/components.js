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
