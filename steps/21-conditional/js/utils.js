// ===========================================
// いろいろな場所で使う、小さな道具
// ===========================================

// 文字を HTML に埋め込んでも安全な形に変える
export function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// 並び順に合わせて、配列を並べ替えたコピーを作る
export function sortBooks(list, sortType) {
  const copied = [...list];
  if (sortType === "title") {
    copied.sort((a, b) => a.title.localeCompare(b.title, "ja"));
  } else if (sortType === "rating") {
    copied.sort((a, b) => b.rating - a.rating);
  } else {
    copied.sort((a, b) => b.id - a.id);
  }
  return copied;
}
