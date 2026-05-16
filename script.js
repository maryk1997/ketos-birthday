const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.classList.add("playing");
    musicBtn.textContent = "♪";
  } else {
    music.pause();
    musicBtn.classList.remove("playing");
    musicBtn.textContent = "♫";
  }
});

const openGift = document.getElementById("openGift");
const pdfPopup = document.getElementById("pdfPopup");
const closePdf = document.getElementById("closePdf");

openGift.addEventListener("click", () => {
  pdfPopup.classList.add("show");
});

closePdf.addEventListener("click", () => {
  pdfPopup.classList.remove("show");
});

pdfPopup.addEventListener("click", (e) => {
  if (e.target === pdfPopup) {
    pdfPopup.classList.remove("show");
  }
});