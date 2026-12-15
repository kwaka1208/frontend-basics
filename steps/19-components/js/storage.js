// ===========================================
// データの読み込みと保存
// ===========================================

const STORAGE_KEY = "hondana-books";

// ブラウザに保存してあればそれを、なければファイルを読み込む
export async function loadBooks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    return JSON.parse(saved);
  }
  const response = await fetch("data/books.json");
  if (!response.ok) {
    throw new Error(`データを読み込めませんでした（${response.status}）`);
  }
  return await response.json();
}

// 受け取った配列をブラウザに保存する
export function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

// 保存したデータを消す
export function clearBooks() {
  localStorage.removeItem(STORAGE_KEY);
}
