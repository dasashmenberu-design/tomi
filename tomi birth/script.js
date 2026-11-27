const toast = document.querySelector("#toast");

const birthdayMessages = [
  "Happy birthday, Thomi! Hope your day is legendary!",
  "Make a wish, eat some cake, and have the best day ever!",
  "It's your day, Thomi! Sending big birthday love!",
  "Best big brother deserves the happiest birthday!"
];
const confettiColors = ["#ff91bc", "#a08aff", "#ff8c70", "#68d9ff", "#fff1a8"];

let toastTimeout;

function celebrate(message = birthdayMessages[Math.floor(Math.random() * birthdayMessages.length)]) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3500);

  for (let index = 0; index < 36; index += 1) {
    const confetti = document.createElement("span");
    confetti.className = "celebration-confetti";
    confetti.style.setProperty("--confetti-left", `${Math.random() * 100}vw`);
    confetti.style.setProperty("--confetti-drift", `${Math.random() * 180 - 90}px`);
    confetti.style.setProperty("--confetti-color", confettiColors[index % confettiColors.length]);
    confetti.style.animationDelay = `${Math.random() * 0.6}s`;
    document.body.append(confetti);
    window.setTimeout(() => confetti.remove(), 3300);
  }
}

document.querySelector("#surprise-button").addEventListener("click", () => celebrate());
document.querySelector("#closing-celebrate").addEventListener("click", () => {
  celebrate("BOOYAH! Thomi wins the Birthday Royale—today's champion!");
});
