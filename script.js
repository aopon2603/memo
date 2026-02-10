const memo = document.getElementById("memo");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const status = document.getElementById("status");

// ページ読み込み時に保存済みメモを復元
window.onload = () => {
  const savedMemo = localStorage.getItem("memo");
  if (savedMemo) {
    memo.value = savedMemo;
  }
};

// 保存ボタン
saveBtn.addEventListener("click", () => {
  localStorage.setItem("memo", memo.value);
  status.textContent = "メモを保存しました。";
});

// クリアボタン
clearBtn.addEventListener("click", () => {
  memo.value = "";
  localStorage.removeItem("memo");
  status.textContent = "メモを削除しました。";
});