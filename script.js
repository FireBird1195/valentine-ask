const envelopeScreen = document.getElementById("envelope-screen");
const letterScreen = document.getElementById("letter-screen");

const envelope = document.getElementById("envelope");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const finalMessage = document.getElementById("final-message");
const catImg = document.getElementById("cat-img");

let yesScale = 1;

// 1) Open letter when envelope is clicked
envelope.addEventListener("click", () => {
  envelopeScreen.classList.remove("active");
  letterScreen.classList.add("active");
});

// 2) Move the "No" button randomly (run away)
function moveNoButton() {
  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;

  const randX = Math.floor(Math.random() * maxX);
  const randY = Math.floor(Math.random() * maxY);

  noBtn.style.position = "absolute";
  noBtn.style.left = randX + "px";
  noBtn.style.top = randY + "px";
}


// 3) When user tries to click "No", it runs away and "Yes" grows
noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("click", () => {
  moveNoButton();
  yesScale += 0.15;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// 4) When user clicks "Yes", show final message + change cat gif
yesBtn.addEventListener("click", () => {
  finalMessage.classList.remove("hidden");
  noBtn.style.display = "none";

  // Change to dancing cat if you have it
  catImg.src = "assets/cat_dance.gif";
});
