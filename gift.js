// Put your own recording next to index.html and set src, e.g. "./cover.mp4".
// Use kind: "video" for a video or kind: "audio" for an MP3/M4A.
const recording = { src: "", kind: "audio" };

const steps = ["intro", "agreement", "reveal"];
const panels = steps.map(id => document.getElementById(id));
const dots = [...document.querySelectorAll(".progress span")];
const progress = document.querySelector(".progress");
const form = document.getElementById("agreement-form");
const checks = [...form.querySelectorAll('input[type="checkbox"]')];
const accept = document.getElementById("accept");

function syncAgreement() {
  accept.disabled = !checks.every(check => check.checked);
}

function show(id, focus = true) {
  if (!steps.includes(id)) return;
  const index = steps.indexOf(id);
  panels.forEach((panel, i) => { panel.hidden = i !== index; });
  dots.forEach((dot, i) => {
    dot.classList.toggle("current", i === index);
    dot.classList.toggle("complete", i < index);
  });
  progress.setAttribute("aria-label", `Етап ${index + 1} із ${steps.length}`);
  if (focus) {
    document.getElementById(id + "-title")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  if (id !== "reveal") document.querySelectorAll("audio, video").forEach(media => media.pause());
}

document.getElementById("open-letter").addEventListener("click", () => show("agreement"));
checks.forEach(check => check.addEventListener("change", syncAgreement));
form.addEventListener("submit", event => {
  event.preventDefault();
  if (checks.every(check => check.checked)) show("reveal");
});
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => show(button.dataset.go));
});
document.getElementById("restart").addEventListener("click", () => {
  form.reset();
  syncAgreement();
  document.querySelectorAll("audio, video").forEach(media => {
    if (media.readyState > 0) media.currentTime = 0;
  });
  show("intro");
  document.getElementById("open-letter").focus({ preventScroll: true });
});

if (recording.src) {
  const player = document.createElement(recording.kind === "video" ? "video" : "audio");
  player.controls = true;
  player.preload = "metadata";
  player.src = recording.src;
  player.setAttribute("playsinline", "");
  player.setAttribute("aria-label", "Новорічний кавер");
  document.getElementById("player-area").replaceChildren(player);
}

syncAgreement();
show("intro", false);
