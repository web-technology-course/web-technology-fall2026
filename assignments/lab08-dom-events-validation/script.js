cat << 'EOF' > assignments/lab08-dom-events-validation/script.js
// author: hamzakhan0073000-arch

// ---------- Part B ----------
// B1. Select #title and change its text.
const title = document.querySelector("#title");
title.textContent = "Study Circle - Week 8";

// B2. Add the class "highlight" to the FIRST .tip only.
const firstTip = document.querySelector(".tip");
firstTip.classList.add("highlight");

// B3. Remove the class "hidden" from #welcome.
const welcome = document.querySelector("#welcome");
welcome.classList.remove("hidden");

// B4. The like counter (#likeBtn and #likeCount).
let count = 0;
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");
likeBtn.addEventListener("click", function () {
  count = count + 1;
  likeCount.textContent = count;
});

// B5. The show / hide toggle (#rulesBtn and #rules).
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
// C7, C8, C9
const form = document.querySelector("#joinForm");
const username = document.querySelector("#username");
const message = document.querySelector("#message");
const preview = document.querySelector("#preview");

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

username.addEventListener("input", function () {
  preview.textContent = "Your badge: " + username.value;
});
EOF
node --test assignments/lab08-dom-events-validation/tests/test.js