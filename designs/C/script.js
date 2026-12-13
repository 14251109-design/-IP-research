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


// 5種類のフォント
const randomFonts = [
  "Mochiy Pop One",
  "Noto Serif JP",
  "RocknRoll One",
  "Zen Kurenaido",
  "DotGothic16"
];

// フォントをランダムに設定
const textElements = document.querySelectorAll(".random-font");

textElements.forEach(element => {
  const randomIndex = Math.floor(Math.random() * randomFonts.length);

  element.style.fontFamily =
    `"${randomFonts[randomIndex]}", sans-serif`;
});
