// author: alishbajahanzaib

// Lab 8. Write all your code in THIS file. Do not edit index.html.
// Follow Parts B and C of README.md in this folder, in order.
// Replace "your-github-username" on the first line with your own GitHub
// username, and keep that line.

// ---------- Part B ----------
// B1.
const title = document.querySelector("#title");
title.textContent = "Study Circle - Week 8";

// B2. 
const tip = document.querySelector(".tip");
tip.classList.add("highlight");

// B3. 
const welcome = document.querySelector("#welcome");
welcome.classList.remove("hidden");

// B4. 
let count = 0;
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");

likeBtn.addEventListener("click", function () {
  count = count + 1;
  likeCount.textContent = count;
});

// B5. 
const rulesBtn = document.querySelector("#rulesBtn");
const rules = document.querySelector("#rules");

rulesBtn.addEventListener("click", function () {
  if (rules.style.display === "none") {
    rules.style.display = "block";
  } else {
    rules.style.display = "none";
  }
});


// ---------- Part C ----------
// C7. Form validation
const form = document.querySelector("#joinForm");
const username = document.querySelector("#username");
const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (username.value === "") {
    message.textContent = "Please type your name.";
    // C8
    message.classList.add("error");
  } else {
    message.textContent = "Welcome, " + username.value + "!";
    // C8
    message.classList.remove("error");
  }
});
// C9. Live preview
const preview = document.querySelector("#preview");
username.addEventListener("input", function () {
  preview.textContent = "Your badge: " + username.value;
});
