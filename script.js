const scene = document.getElementById("scene");
const envelope = document.getElementById("envelope");
const openText = document.getElementById("openText");
const music = document.getElementById("music");

let opened = false;

scene.addEventListener("click", async () => {
  if (opened) return;
  opened = true;

  openText.classList.add("hidden");
  envelope.classList.add("open");


  try {
    await music.play();
  } catch (e) {
    console.log("Music autoplay blocked until interaction.");
  }
});

/* srčki v ozadju */
function createBgHeart() {
  const heart = document.createElement("div");
  heart.className = "bg-heart";
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  const size = Math.random() * 10 + 12;
  heart.style.fontSize = size + "px";

  const duration = Math.random() * 3 + 4;
  heart.style.animationDuration = duration + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

setInterval(createBgHeart, 400);