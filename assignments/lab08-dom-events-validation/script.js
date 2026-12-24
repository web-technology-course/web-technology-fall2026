
// author: your-github-username

// Lab 8. Write all your code in THIS file. Do not edit index.html.
// Follow Parts B and C of README.md in this folder, in order.

// ---------- Part B ----------

// B1. Select #title and change its text.
const title = document.querySelector("#title");
title.textContent = "Welcome to Lab 8";

// B2. Add the class "highlight" to the FIRST .tip only.
const firstTip = document.querySelector(".tip");
firstTip.classList.add("highlight");

// B3. Remove the class "hidden" from #welcome.
const welcome = document.querySelector("#welcome");
welcome.classList.remove("hidden");

// B4. The like counter (#likeBtn and #likeCount).
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");

let count = 0;

likeBtn.addEventListener("click", function () {
  count++;
  likeCount.textContent = count;
});

// B5. The show / hide toggle (#rulesBtn and #rules).
const rulesBtn = document.querySelector("#rulesBtn");
const rules = document.querySelector("#rules");

rulesBtn.addEventListener("click", function () {
  rules.classList.toggle("hidden");
});

// ---------- Part C ----------

// C7. Fix the three bugs.
const form = document.querySelector("#joinForm");
const username = document.querySelector("#username");
const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (username.value.trim() === "") {
    message.textContent = "Please type your name.";
  } else {
    message.textContent = "Welcome, " + username.value + "!";
  }
});

// C8. Add the "error" class when the username is empty.
form.addEventListener("submit", function () {
  if (username.value.trim() === "") {
    username.classList.add("error");
  } else {
    username.classList.remove("error");
  }
});

// C9. Live preview of the username.
username.addEventListener("input", function () {
  message.textContent = "Preview: " + username.value;
});
