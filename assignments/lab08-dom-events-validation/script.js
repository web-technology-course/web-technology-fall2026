// author: kaleemyashfa74-oss

// Lab 8. Write all your code in THIS file. Do not edit index.html.

// ---------- Part B ----------

// B1. Change the title.
document.querySelector("#title").textContent = "Study Circle - Week 8";

// B2. Highlight the first tip only.
document.querySelector(".tip").classList.add("highlight");

// B3. Show the welcome message.
document.querySelector("#welcome").classList.remove("hidden");

// B4. Like counter.
let count = 0;

const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");

likeBtn.addEventListener("click", function () {
  count = count + 1;
  likeCount.textContent = count;
});

// B5. Show / hide rules.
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

// C7. Fix the form.
const form = document.querySelector("#joinForm");
const username = document.querySelector("#username");
const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (username.value === "") {
    message.textContent = "Please type your name.";
    message.classList.add("error");
  } else {
    message.textContent = "Welcome, " + username.value + "!";
    message.classList.remove("error");
  }
});

// C9. Live preview.
const preview = document.querySelector("#preview");

username.addEventListener("input", function () {
  preview.textContent = "Your badge: " + username.value;
});