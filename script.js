const screens = [...document.querySelectorAll(".screen")];
const welcomeBear = document.getElementById("welcomeBear");
const angryBtn = document.getElementById("angryBtn");
const forgiveBtn = document.getElementById("forgiveBtn");
const reaction = document.getElementById("reaction");
const ambient = document.getElementById("ambient");
let angryClicks = 0;
let soundOn = false;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.getElementById("startBtn").addEventListener("click", () => showScreen("apology"));

const messages = [
  "Oh no... the bear has started crying. 😭",
  "The bear is hiding its face. It says it is sorry...",
  "Look, it made you a tiny apology sign. 🥺",
  "This bear is officially requesting a second chance.",
  "The bear promises to listen. No pressure, though. 💗"
];
const maxAngryClicks = 5;
angryBtn.addEventListener("click", () => {
  angryClicks++;
  const bear = document.querySelector(".letter-bear");
  bear.classList.add("crying");
  if (angryClicks >= 2) bear.classList.add("pleading");
  reaction.textContent = messages[Math.min(angryClicks - 1, messages.length - 1)];
  const angryScale = Math.max(.76, 1 - angryClicks * .045);
  const forgiveScale = Math.min(1.42, 1 + angryClicks * .09);
  angryBtn.style.transform = `scale(${angryScale})`;
  forgiveBtn.style.transform = `scale(${forgiveScale})`;
  angryBtn.style.opacity = String(Math.max(.82, 1 - angryClicks * .025));
});

forgiveBtn.addEventListener("click", () => {
  showScreen("celebration");
  makeConfetti();
  makeHearts(18);
});

function makeConfetti() {
  const bits = ["💗", "✨", "🌸", "💕", "★"];
  for (let i = 0; i < 55; i++) {
    const item = document.createElement("span");
    item.className = "confetti";
    item.textContent = bits[Math.floor(Math.random() * bits.length)];
    item.style.left = Math.random() * 100 + "vw";
    item.style.animationDelay = Math.random() * .8 + "s";
    item.style.fontSize = (12 + Math.random() * 15) + "px";
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 3800);
  }
}
function makeHearts(count = 12) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floaty";
    heart.textContent = ["♡", "♥", "✧", "✿"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    heart.style.fontSize = (15 + Math.random() * 18) + "px";
    ambient.appendChild(heart);
    setTimeout(() => heart.remove(), 11000);
  }
}
setInterval(() => makeHearts(2), 2200);

document.getElementById("replayBtn").addEventListener("click", () => {
  angryClicks = 0;
  angryBtn.style.transform = "";
  forgiveBtn.style.transform = "";
  angryBtn.style.opacity = "";
  const bear = document.querySelector(".letter-bear");
  bear.classList.remove("crying", "pleading");
  reaction.textContent = "The bear is waiting very nervously...";
  showScreen("welcome");
});

// Sound is opt-in; the site stays silent unless the visitor enables it.
document.getElementById("soundToggle").addEventListener("click", (event) => {
  soundOn = !soundOn;
  event.currentTarget.querySelector("span").textContent = soundOn ? "Sound on" : "Sound off";
  if (soundOn) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = 660;
      gain.gain.setValueAtTime(.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.045, ctx.currentTime + .02);
      gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .18);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + .2);
    } catch (_) {}
  }
});
