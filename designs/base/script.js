// 日付を取得する
const params = new URLSearchParams(location.search);
const day = Number(params.get("day")) || 1;

// 日付ごとの計算問題

const problemSets = {
  1: ["4+2", "3+7", "21+25", "86+46", "506+197"],
  2: ["5+3", "2+9", "32+14", "75+58", "604+198"],
  3: ["6+1", "4+8", "43+25", "68+57", "703+198"],
  4: ["7+2", "5+9", "51+27", "94+38", "805+196"],
  5: ["8+1", "6+7", "24+35", "57+68", "487+196"],
  6: ["3+5", "8+6", "31+26", "79+54", "608+197"]
};


// 選んだ日付の問題を表示する
const selectedProblems = problemSets[day] || problemSets[1];

document.querySelectorAll(".problem-expression").forEach((element, index) => {
  if (selectedProblems[index]) {
    element.textContent = selectedProblems[index];
  }
});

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
// 正誤判定
document.getElementById("checkBtn").addEventListener("click", () => {

  const answers = [];

  // 現在表示されている5つの計算式から正解を計算
  document.querySelectorAll(".problem-expression").forEach(element => {
    const numbers = element.textContent.split("+").map(Number);
    answers.push(numbers.reduce((a, b) => a + b, 0));
  });

  let correctCount = 0;
  let resultHTML = "";

  for (let i = 1; i <= 5; i++) {

    const userAnswer =
      document.getElementById("answer" + i).value.trim();

    if (userAnswer !== "" && Number(userAnswer) === answers[i - 1]) {

      resultHTML += "第" + i + "問：○ 正解！<br>";
      correctCount++;

    } else {

      resultHTML += "第" + i + "問：× 不正解<br>";
      resultHTML += "正解は " + answers[i - 1] + " です。<br>";

    }
  }

  resultHTML += "<br>5問中 " + correctCount + " 問正解です。";

  document.getElementById("checkResult").innerHTML = resultHTML;

});
