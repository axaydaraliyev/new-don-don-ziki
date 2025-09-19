import { elScore } from "./html-selection.js";
import { channel1 } from "./constsants.js";

let scoreValue = 0;

export function updateScore(winner) {
  if (winner.startsWith("YOU WIN")) {
    scoreValue++;
    channel1.postMessage("add");
  } else if (winner.startsWith("LOSER") && scoreValue > 0) {
    scoreValue--;
    channel1.postMessage("remove");
  }
  elScore.textContent = scoreValue;
  channel1.postMessage("defoult");
}
channel1.addEventListener("message", (evt) => {
  if (evt.data === "add") {
    scoreValue++;
  } else if (evt.data === "remove") {
    scoreValue--;
  } else {
    elScore.textContent = scoreValue;
  }
});

export function resetScore() {
  scoreValue = 0;
  elScore.textContent = scoreValue;
}
