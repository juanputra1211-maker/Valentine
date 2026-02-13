const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const rain = document.getElementById("rain");
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const celebration = document.getElementById("celebration");

noBtn.addEventListener("click", () => {
  yesBtn.classList.add("shake");
  setTimeout(() => {
    yesBtn.classList.remove("shake");
  }, 500);
});

yesBtn.addEventListener("click", () => {
  // Sembunyikan pertanyaan dan tombol
  question.style.display = "none";
  buttons.style.display = "none";

  // Tampilkan hujan hati
  rain.classList.remove("hidden");
  for (let i = 0; i < 60; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 4 + "s";
    rain.appendChild(heart);
  }

  // Tampilkan tulisan perayaan
  celebration.classList.remove("hidden");

  // Hentikan hujan setelah 6 detik
  setTimeout(() => {
    rain.classList.add("hidden");
    rain.innerHTML = "";
  }, 6000);
});
