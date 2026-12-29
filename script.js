"use strict";

const $ = (id) => document.getElementById(id);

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

function startGame() {
  showScreen("play");
}

$("start-button").addEventListener("click", startGame);
