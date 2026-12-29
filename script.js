"use strict";

const $ = (id) => document.getElementById(id);

const FIRST = 1;
const LAST = 100;
const RETRY_LOCK_MS = 1000; // 爆発直後の押し間違いを防ぐ時間

let bomb = 0;
let min = FIRST;
let max = LAST;

const screens = {
  start: $("screen-start"),
  play: $("screen-play"),
  boom: $("screen-boom"),
};

function showScreen(name) {
  for (const key in screens) {
    screens[key].hidden = key !== name;
  }
  document.body.classList.toggle("is-boom", name === "boom");
  window.scrollTo(0, 0);
}

// 残り1つ＝次の人は爆弾を言うしかない状態
function isDoomed() {
  return min === max;
}

function showRange() {
  const doomed = isDoomed();
  $("range-min").textContent = min;
  $("range-max").textContent = max;
  $("range-wave").hidden = doomed;
  $("range-max").hidden = doomed;
  $("range-label").textContent = doomed ? "残念、詰みです" : "今の範囲";
  $("message").textContent = doomed ? "死ぬ覚悟はありますか？" : "";
  document.body.classList.toggle("is-doomed", doomed);
}

// 受け付けられない入力ならメッセージを、問題なければ空文字を返す
function checkInput(text) {
  if (text === "") {
    return "数字を入れてね";
  }
  if (!/^[0-9]+$/.test(text)) {
    return "整数だけ入れてね";
  }
  const number = Number(text);
  if (number < min || number > max) {
    if (isDoomed()) {
      return `もう${min}しかありません`;
    }
    return `${min}〜${max}の数字を入れてね`;
  }
  return "";
}

function startGame() {
  bomb = FIRST + Math.floor(Math.random() * (LAST - FIRST + 1));
  min = FIRST;
  max = LAST;
  showRange();
  $("guess-input").value = "";
  showScreen("play");
}

function explode() {
  $("bomb-number").textContent = bomb;
  const retry = $("retry-button");
  retry.disabled = true;
  setTimeout(() => {
    retry.disabled = false;
  }, RETRY_LOCK_MS);
  showScreen("boom");
}

function submitGuess(event) {
  event.preventDefault();
  const input = $("guess-input");
  const text = input.value.normalize("NFKC").trim(); // 全角数字は半角として扱う
  const error = checkInput(text);
  input.value = "";
  if (error) {
    $("message").textContent = error;
    return;
  }

  const guess = Number(text);

  if (guess === bomb) {
    explode();
    return;
  }
  if (guess < bomb) {
    min = guess + 1;
  } else {
    max = guess - 1;
  }
  showRange();
}

$("start-button").addEventListener("click", startGame);
$("guess-form").addEventListener("submit", submitGuess);
$("retry-button").addEventListener("click", startGame);
