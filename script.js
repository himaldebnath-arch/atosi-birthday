
/* BALLOON INTERACTION */

const balloons = document.querySelectorAll(".balloon");
const words = document.getElementById("words");
const instruction = document.getElementById("instruction");
const surprise = document.getElementById("surprise");
const continueBtn = document.getElementById("continueBtn");

let poppedCount = 0;

const collectedWords = new Set();
const correctOrder = ["Happy", "Birthday", "To You"];

balloons.forEach((balloon) => {
  balloon.addEventListener("click", () => {

    if (balloon.classList.contains("popped")) return;

    const word = balloon.dataset.word;

    balloon.classList.add("popped");
    collectedWords.add(word);

    words.innerHTML = "";

    correctOrder.forEach((correctWord) => {
      if (collectedWords.has(correctWord)) {
        const message = document.createElement("span");
        message.textContent = correctWord;
        words.appendChild(message);
      }
    });

    poppedCount++;

    if (poppedCount === 1) {
      instruction.textContent = "One more surprise awaits! 🎈";
    }

    if (poppedCount === 2) {
      instruction.textContent = "Almost there! ❤️";
    }

    if (poppedCount === 3) {
      instruction.textContent = "";
      surprise.classList.remove("hidden");
    }

  });
});


/* DOOR INTERACTION */

const doorScene = document.getElementById("doorScene");
const door = document.querySelector(".royal-door");
const openDoorBtn = document.getElementById("openDoorBtn");
const doorMessage = document.getElementById("doorMessage");

continueBtn.addEventListener("click", () => {

  document.querySelectorAll(
    ".decoration, .top-text, h1, h2, .subtitle, .balloon-area, .words, #instruction, #surprise, .footer"
  ).forEach((element) => {
    element.classList.add("hidden");
  });

  doorScene.classList.remove("hidden");

});

openDoorBtn.addEventListener("click", () => {

  if (door.classList.contains("open")) return;

  door.classList.add("open");

  openDoorBtn.disabled = true;
  openDoorBtn.textContent = "The Door Is Opening...";

  doorMessage.textContent = "Welcome to your magical world! ❤️";

  setTimeout(() => {
    doorScene.classList.add("hidden");
    cakeScene.classList.remove("hidden");
  }, 2200);

});


/* CAKE AND GIFT INTERACTION */

const cakeScene = document.getElementById("cakeScene");
const cakeArea = document.getElementById("cakeArea");
const cakeMessage = document.getElementById("cakeMessage");
const blowBtn = document.getElementById("blowBtn");
const giftScene = document.getElementById("giftScene");
const openGiftBtn = document.getElementById("openGiftBtn");

function blowCandles() {

  if (cakeScene.classList.contains("blown")) return;

  cakeScene.classList.add("blown");

  cakeMessage.textContent = "Your wish is on its way! ❤️";
  blowBtn.classList.add("hidden");

  setTimeout(() => {
    cakeArea.classList.add("hidden");
    giftScene.classList.remove("hidden");
  }, 1000);

}

cakeArea.addEventListener("click", blowCandles);
blowBtn.addEventListener("click", blowCandles);


/* PHOTO GALLERY INTERACTION */

const memoryScene = document.getElementById("memoryScene");
const memoryPhoto = document.getElementById("memoryPhoto");
const photoNumber = document.getElementById("photoNumber");
const nextPhotoBtn = document.getElementById("nextPhotoBtn");

const photos = [
  "Photo/Photo1.jpg",
  "Photo/Photo2.jpg",
  "Photo/Photo3.jpg",
  "Photo/Photo4.jpg",
  "Photo/Photo5.jpg"
];

let currentPhoto = 0;

function showPhoto() {

  memoryPhoto.src = photos[currentPhoto];

  photoNumber.textContent =
    "Memory " + (currentPhoto + 1) + " of " + photos.length;

  if (currentPhoto === photos.length - 1) {
    nextPhotoBtn.textContent = "Finish Memories ❤️";
  } else {
    nextPhotoBtn.textContent = "Next Memory ➜";
  }

}

openGiftBtn.addEventListener("click", () => {

  giftScene.classList.add("hidden");
  memoryScene.classList.remove("hidden");

  currentPhoto = 0;
  showPhoto();

});

nextPhotoBtn.addEventListener("click", () => {

  if (currentPhoto < photos.length - 1) {

    currentPhoto++;
    showPhoto();

  } else {

    memoryScene.classList.add("hidden");
    letterScene.classList.remove("hidden");

  }

});


/* LETTER INTERACTION */

const letterScene = document.getElementById("letterScene");
const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");
const letterHint = document.getElementById("letterHint");

envelope.addEventListener("click", () => {

  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");

  letterHint.textContent = "A letter, written just for you ❤️";

  setTimeout(() => {
    letterContent.classList.remove("hidden");
  }, 900);

});

/* FINAL ENDING INTERACTION */

const letterContinueBtn =
  document.getElementById("letterContinueBtn");

const endingScene =
  document.getElementById("endingScene");

const replayBtn =
  document.getElementById("replayBtn");

letterContinueBtn.addEventListener("click", () => {

  letterScene.classList.add("hidden");

  endingScene.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

replayBtn.addEventListener("click", () => {

  window.location.reload();

});
