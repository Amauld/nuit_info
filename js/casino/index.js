/** Branche la table sur le musée : boutons, frise, jetons de visite, easter eggs. */
import { openTable, closeTable, isTableOpen, configureTable, rewardVisit, loadProgress, chipRain } from "./table.js";
import { sounds } from "./sound.js";
import { YEARS } from "../data/index.js";
import { stopTour } from "../controls/tour.js";
import { scrollToRoom } from "../controls/scroll.js";
import { swapRoom, openArchive } from "../ui/archive.js";
import { state, focus } from "../state.js";
import { $ } from "../utils.js";

function enter(year) {
  stopTour();
  openTable(year);
}

configureTable({
  // un souvenir retrouvé reste marqué dans la frise
  onRestored: (years) =>
    [...$("tl").children].forEach((dot, i) => dot.classList.toggle("restored", years.includes(YEARS[i].year))),
  goToRoom: (year) => {
    const index = YEARS.findIndex((room) => room.year === year);
    if (!state.isOpen) {
      scrollToRoom(index);
      openArchiveSoon(index);
    } else if (index !== focus.index) swapRoom(index);
  },
});

// laisse la caméra arriver devant le tableau avant d'entrer dans la salle
const openArchiveSoon = (index) => gsap.delayedCall(2, () => !isTableOpen() && openArchive(index));

$("casinoBtn").addEventListener("click", () => enter());
$("betRoom").addEventListener("click", () => enter(YEARS[focus.index].year));
// en phase de capture : la table se ferme AVANT que la version texte mémorise l'état
$("plainBtn").addEventListener("click", () => isTableOpen() && closeTable(), true);
document.addEventListener("chrono:visit", (event) => rewardVisit(event.detail));

// easter egg : taper 777 fait pleuvoir des jetons
let typed = "";
addEventListener("keydown", (event) => {
  if (event.target.closest?.("input, textarea")) return; // pas pendant la saisie
  typed = (typed + event.key).slice(-3);
  if (typed !== "777") return;
  chipRain(90);
  sounds.jackpot();
});
// easter egg tactile : cinq clics sur la marque
let taps = 0;
$("brand").addEventListener("click", () => {
  if (++taps % 5) return;
  chipRain(90);
  sounds.jackpot();
});

export function startCasino() {
  $("casinoBtn").hidden = false;
  loadProgress();
}
