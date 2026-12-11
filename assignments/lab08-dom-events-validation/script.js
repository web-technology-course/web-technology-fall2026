// author: AreeshaAmeer001

// Lab 8. Write all your code in THIS file. Do not edit index.html.
// Follow Parts B and C of README.md in this folder, in order.
// Replace "your-github-username" on the first line with your own GitHub
// username, and keep that line.

// ---------- Part B ----------
// B1. #title ka text change karna hai.
document.querySelector("#title").textContent = "Study Circle - Week 8";

// B2. Sirf PEHLE .tip ko "highlight" class deni hai.
document.querySelector(".tip").classList.add("highlight");

// B3. #welcome se "hidden" class hatani hai.
document.querySelector("#welcome").classList.remove("hidden");

// B4. Like wala button (#likeBtn aur #likeCount).
let count = 0;
const likeButton = document.querySelector("#likeBtn");
const likeNumber = document.querySelector("#likeCount");

likeButton.addEventListener("click", function () {
  count = count + 1;
  likeNumber.textContent = count;
});

// B5. Show / Hide wala button (#rulesBtn aur #rules).
const rulesButton = document.querySelector("#rulesBtn");
const rulesBox = document.querySelector("#rules");

rulesButton.addEventListener("click", function () {
  if (rulesBox.style.display === "none") {
    rulesBox.style.display = "block";
  } else {
    rulesBox.style.display = "none";
  }
});

// ---------- Part C ----------
// C7. Form wale code me 3 bugs the, wo fix kar diye hain.
// Neeche C8 (error class) aur C9 (live preview) bhi add kar diya hai.
const joinForm = document.querySelector("#joinForm");
const userNameInput = document.querySelector("#username");
const msgBox = document.querySelector("#message");

joinForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (userNameInput.value === "") {
    msgBox.textContent = "Please type your name.";
    msgBox.classList.add("error");
  } else {
    msgBox.textContent = "Welcome, " + userNameInput.value + "!";
    msgBox.classList.remove("error");
  }
});

// C9. Live preview
const previewBox = document.querySelector("#preview");

userNameInput.addEventListener("input", function () {
  previewBox.textContent = "Your badge: " + userNameInput.value;
});