// 日にちごとの計算式
const problemSets = {
  1: ["4+2", "3+7", "21+25", "86+46", "506+197"],
  2: ["5+3", "2+8", "32+14", "75+38", "408+296"],
  3: ["6+1", "4+5", "23+16", "67+54", "305+184"],
  4: ["7+2", "1+9", "42+13", "58+36", "617+205"]
};

// URLから何日目かを読み取る
const params = new URLSearchParams(location.search);
const day = params.get("day") || "1";

// 計算式を表示する
const expressions = document.querySelectorAll(".problem-expression");

if (problemSets[day]) {
  expressions.forEach((element, index) => {
    element.textContent = problemSets[day][index];
  });
}

// 時間測定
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
