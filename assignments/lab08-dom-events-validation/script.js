// author: Ukashaa8

// ---------- Part B ----------

// B1. Change title text
document.querySelector("#title").textContent = "Study Circle - Week 8";

// B2. Highlight first tip
document.querySelector(".tip").classList.add("highlight");

// B3. Show welcome message
document.querySelector("#welcome").classList.remove("hidden");

// B4. Like counter
let count = 0;
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");

likeBtn.addEventListener("click", function () {
  count = count + 1;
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

// C7. Fix form bugs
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

// C9. Live preview
const preview = document.querySelector("#preview");

username.addEventListener("input", function () {
  preview.textContent = "Your badge: " + username.value;
});