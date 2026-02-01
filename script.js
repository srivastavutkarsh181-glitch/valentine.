const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

yesBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  popup.classList.add("hidden");
});

noBtn.addEventListener("click", () => {
  alert("Wrong button 😤💔");
});