// ===========================================
// ほんだな：画面まわりの小さな機能（14章までに作ったもの）
// ダークモード・トースト・読書タイマー
// 19章から「モジュール」にした。showToast だけを外に公開する。
// ===========================================

// --- ダークモードの切り替え ---
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("theme-dark");
  if (document.documentElement.classList.contains("theme-dark")) {
    themeToggle.textContent = "ライトモード";
  } else {
    themeToggle.textContent = "ダークモード";
  }
});

// --- 数秒で消えるお知らせ（トースト） ---
const toastArea = document.querySelector("#toast-area");

export function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastArea.append(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// --- 読書タイマー ---
const timerDisplay = document.querySelector("#timer-display");
const timerStart = document.querySelector("#timer-start");
const timerStop = document.querySelector("#timer-stop");
const timerReset = document.querySelector("#timer-reset");

let seconds = 0;
let timerId = null;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const rest = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(rest).padStart(2, "0");
}

timerStart.addEventListener("click", () => {
  timerId = setInterval(() => {
    seconds = seconds + 1;
    timerDisplay.textContent = formatTime(seconds);
  }, 1000);
  timerStart.disabled = true;
  timerStop.disabled = false;
  timerReset.disabled = true;
});

timerStop.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  timerStart.disabled = false;
  timerStop.disabled = true;
  timerReset.disabled = false;
  if (seconds >= 60) {
    showToast(`${Math.floor(seconds / 60)}分読みました。おつかれさまでした`);
  }
});

timerReset.addEventListener("click", () => {
  seconds = 0;
  timerDisplay.textContent = formatTime(seconds);
  timerReset.disabled = true;
});
