// author: manan8989-png

// ---------- Part B ----------

// B1. Select #title and change its text.
document.querySelector("#title").textContent = "Study Circle - Week 8";

// B2. Add the class "highlight" to the FIRST .tip only.
document.querySelector(".tip").classList.add("highlight");

// B3. Remove the class "hidden" from #welcome.
document.querySelector("#welcome").classList.remove("hidden");

// B4. The like counter (#likeBtn and #likeCount).
let count = 0;
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");
likeBtn.addEventListener("click", function() {
    count = count + 1;
    likeCount.textContent = count;
});

// B5. The show / hide toggle (#rulesBtn and #rules).
const rulesBtn = document.querySelector("#rulesBtn");
const rules = document.querySelector("#rules");
rulesBtn.addEventListener("click", function() {
    if (rules.style.display === "none") {
        rules.style.display = "block";
    } else {
        rules.style.display = "none";
    }
});

// ---------- Part C ----------

// C7. Form bugs fixed (selector, value property, preventDefault)
const form = document.querySelector("#joinForm"); // Fixed missing '#'
const username = document.querySelector("#username");
const message = document.querySelector("#message");
const preview = document.querySelector("#preview");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Fixed missing line
    if (username.value === "") { // Fixed .textContent to .value
        message.textContent = "Please type your name.";
        message.classList.add("error"); // C8: Add error class
        preview.textContent = "";
    } else {
        message.textContent = "Welcome, " + username.value + "!";
        message.classList.remove("error"); // C8: Remove error class
    }
});

// C9. The live preview
username.addEventListener("input", function() {
    preview.textContent = "Your badge: " + username.value;
});
