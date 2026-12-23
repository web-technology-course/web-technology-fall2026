
// author: sh1163129-png
// Replace the placeholder with your actual GitHub username.

// Lab 8 — Do not edit index.html.

// ---------- Part B ----------

// B1. Change the title
const title = document.querySelector("#title");
title.textContent = "Study Circle - Week 8";

// B2. Highlight the FIRST tip only
const firstTip = document.querySelector(".tip");
firstTip.classList.add("highlight");

// B3. Show the welcome line
const welcome = document.querySelector("#welcome");
welcome.classList.remove("hidden");

// B4. Like counter
let count = 0;

const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");

likeBtn.addEventListener("click", function () {
  count++;
  likeCount.textContent = count;
});

// B5. Show / hide toggle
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

// C7. Fix the three bugs
const form = document.querySelector("#joinForm");
const username = document.querySelector("#username");
const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (username.value.trim() === "") {
    message.textContent = "Please type your name.";
    message.classList.add("error");
  } else {
    message.textContent = "Welcome, " + username.value + "!";
    message.classList.remove("error");
  }
});

// C9. Live preview
const preview = document.querySelector("#preview");

username.addEventListener("input", function () {
  preview.textContent = "Your badge: " + username.value;
});
