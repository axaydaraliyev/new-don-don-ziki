import { aiChoose } from "./ai-choose.js";
import { checkWinner } from "./check-winner.js";
import { mode, modeChanger, channel1 } from "./constsants.js";
import {
  elAi,
  elCountText,
  elHands,
  elModeChanger,
  elPlayer,
  elRefreshGameButton,
  elStatusText,
} from "./html-selection.js";
import { switchZone } from "./swich-zone.js";
import { updateScore } from "./score.js";
// -----------------------------------

// -----------------------------------

elHands.forEach((el) => {
  el.addEventListener("click", (e) => {
    const player = e.target.alt;
    const playerSrc = e.target.src;
    elPlayer.src = playerSrc;
    switchZone(true);
    setTimeout(() => {
      const ai = aiChoose(mode);
      const winner = checkWinner(ai, player);
      elStatusText.textContent = winner;
      console.log(ai);
      elAi.src = `images/${ai}.svg`;

      updateScore(winner);

      elRefreshGameButton.classList.remove("hidden");
      elStatusText.classList.remove("hidden");
    }, 1000);
  });
});

elRefreshGameButton.addEventListener("click", () => {
  switchZone(false);
  elAi.src = `images/Oval.svg`;
  elRefreshGameButton.classList.add("hidden");
  elStatusText.classList.add("hidden");
});

elModeChanger.addEventListener("click", () => {
  if (mode === "easy") {
    elModeChanger.textContent = "Hard";
    modeChanger("hard");
    channel1.postMessage("hard");
  } else {
    elModeChanger.textContent = "Easy";
    modeChanger("easy");
    channel1.postMessage("easy");
  }
});
channel1.addEventListener("message", (evt) => {
  if (evt.data === "hard") {
    elModeChanger.textContent = "Hard";
    modeChanger("hard");
  } else {
    elModeChanger.textContent = "Easy";
    modeChanger("easy");
  }
});

// qoyda ni ochilib yoplishi uchun sinxronizatsya
const rulesBtn = document.getElementById("rulesBtn");
const closeBtn = document.getElementById("closeBtn");
const modal = document.getElementById("my_modal_3");

rulesBtn.addEventListener("click", () => {
  modal.showModal();
  channel1.postMessage("open");
});

closeBtn.addEventListener("click", () => {
  modal.close();
  channel1.postMessage("close");
});

channel1.addEventListener("message", (evt) => {
  if (evt.data === "open") {
    modal.showModal();
  } else if (evt.data === "close") {
    modal.close();
  }
});
