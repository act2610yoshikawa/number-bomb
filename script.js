"use strict";

const $ = (id) => document.getElementById(id);

const FIRST = 1;
const LAST = 100;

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
  window.scrollTo(0, 0);
}

function showRange() {
  $("range-min").textContent = min;
  $("range-max").textContent = max;
}

function startGame() {
  bomb = FIRST + Math.floor(Math.random() * (LAST - FIRST + 1));
  min = FIRST;
  max = LAST;
  showRange();
  $("guess-input").value = "";
  showScreen("play");
}

function submitGuess(event) {
  event.preventDefault();
  const input = $("guess-input");
  const guess = Number(input.value);
  input.value = "";

  if (guess === bomb) {
    showScreen("boom");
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
