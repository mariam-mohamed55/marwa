const floating = document.getElementById("floatingElements");

const symbols = ["♡", "🦋", "✧", "💜"];

function createFloating() {
  const item = document.createElement("span");

  item.className = "float-item";
  item.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  item.style.left = Math.random() * 100 + "%";
  item.style.fontSize = (14 + Math.random() * 20) + "px";
  item.style.animationDuration = (7 + Math.random() * 8) + "s";

  floating.appendChild(item);

  setTimeout(() => item.remove(), 15000);
}

setInterval(createFloating, 650);

// Gift surprise
const gift = document.getElementById("gift");
const giftBtn = document.getElementById("giftBtn");
const surprise = document.getElementById("surpriseMessage");

function openGift() {
  surprise.classList.add("show");
  gift.textContent = "🎉";

  giftBtn.textContent = "أجمل عيد ميلاد ليكي 💜";
  giftBtn.disabled = true;

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

gift.addEventListener("click", openGift);
giftBtn.addEventListener("click", openGift);

// Image gallery
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".photo-card img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.src;
    lightbox.classList.add("active");
  });
});

function closeImage() {
  lightbox.classList.remove("active");
  lightboxImage.src = "";
}

closeLightbox.addEventListener("click", closeImage);

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeImage();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeImage();
});