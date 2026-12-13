let startTime = null;

document.getElementById("startBtn").addEventListener("click", () => {
  startTime = new Date();
  document.getElementById("result").textContent = "測定中...";
});

document.getElementById("stopBtn").addEventListener("click", () => {
  if (startTime === null) {
    alert("先に入力開始ボタンを押してください。");
    return;
  }

  const endTime = new Date();
  const elapsed = (endTime - startTime) / 1000;

  document.getElementById("result").textContent =
    `測定結果：${elapsed.toFixed(2)} 秒`;

  startTime = null;
});
