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
  showScreen("play");
}

$("start-button").addEventListener("click", startGame);
