import { elChooseZone, elStatusZone } from "./html-selection.js";
import { channel1 } from "./constsants.js";

export function switchZone(boolean) {
  if (boolean) {
    elChooseZone.classList.add("hidden");
    elStatusZone.classList.remove("hidden");
    channel1.postMessage("true");
  } else {
    elChooseZone.classList.remove("hidden");
    elStatusZone.classList.add("hidden");
    channel1.postMessage("true");
  }
}
// channel1.addEventListener("message", (evt) => {
//   if (evt.data === "true") {
//     elChooseZone.classList.remove("hidden");
//     elStatusZone.classList.add("hidden");
   
//   } else {
//      elChooseZone.classList.add("hidden");
//     elStatusZone.classList.remove("hidden");
//   }
// });
