// =========================================================
// ODDAWURLD - script.js
// =========================================================

// ---- Active nav link on click ----
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// ---- Highlight nav link based on scroll position ----
const sections = document.querySelectorAll("section[id], header[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      navLinks.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" },
);

sections.forEach((s) => observer.observe(s));

// ---- Cart counter (we'll connect this to "Add to cart" buttons later) ----
const cartCount = document.getElementById("cartCount");
let cart = 0;

function addToCart(amount = 1) {
  cart += amount;
  cartCount.textContent = cart;
}

// Make it available to later sections
window.addToCart = addToCart;

// =========================================================
// TOAST MESSAGE (small pop-up at the bottom of the screen)
// =========================================================
const toast = document.createElement("div");
toast.className = "toast";
toast.setAttribute("role", "status");
document.body.appendChild(toast);

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// =========================================================
// HERO: headphones tilt with the mouse
// =========================================================
const heroVisual = document.querySelector(".hero-visual");
const heroImg = document.querySelector(".hero-img");

if (heroVisual && heroImg && window.matchMedia("(hover: hover)").matches) {
  heroVisual.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroImg.style.transform = `translate(${x * 14}px, ${y * 14}px) rotate(${x * 4}deg)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    heroImg.style.transform = "";
  });
}

// =========================================================
// HERO: "Watch Collection" video pop-up
// =========================================================
// Paste your own YouTube embed link between the quotes, like:
// "https://www.youtube.com/embed/YOUR_VIDEO_ID"
const VIDEO_URL = "";

const watchBtn = document.querySelector(".watch");

if (watchBtn) {
  const modal = document.createElement("div");
  modal.className = "video-modal";
  modal.innerHTML = `
    <div class="video-box">
      <button class="video-close" aria-label="Close video">&times;</button>
      <div class="video-frame"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const frame = modal.querySelector(".video-frame");

  function openVideo() {
    frame.innerHTML = VIDEO_URL
      ? `<iframe src="${VIDEO_URL}?autoplay=1" title="Collection video" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
      : `<p class="video-empty">Add your video link in script.js (VIDEO_URL) to play it here.</p>`;
    modal.classList.add("open");
  }

  function closeVideo() {
    modal.classList.remove("open");
    frame.innerHTML = ""; // stops the video
  }

  watchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openVideo();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("video-close"))
      closeVideo();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeVideo();
  });
}

// =========================================================
// CATEGORY CARDS: click message
// =========================================================
document.querySelectorAll(".cat-card").forEach((card) => {
  card.addEventListener("click", (e) => {
    e.preventDefault();
    const name = card.querySelector("h3").textContent;
    showToast(`Opening ${name}...`);
  });
});

// =========================================================
// BANNER: "Shop Now" adds earbuds to the cart
// =========================================================
const bannerBtn = document.querySelector(".arrival-copy .btn");

if (bannerBtn) {
  bannerBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addToCart(1);
    showToast("Earbuds added to your cart");
  });
}

// =========================================================
// FADE-IN WHEN SCROLLING (cards + banner)
// =========================================================
const revealItems = document.querySelectorAll(".cat-card, .arrival-card");

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("in");
        revealObserver.unobserve(el);

        // remove the helper classes afterwards so hover effects work normally
        setTimeout(() => {
          el.classList.remove("reveal", "in");
          el.style.transitionDelay = "";
        }, 1100);
      });
    },
    { threshold: 0.15 },
  );

  revealItems.forEach((el, i) => {
    el.classList.add("reveal");
    if (el.classList.contains("cat-card")) {
      el.style.transitionDelay = `${(i % 5) * 0.1}s`;
    }
    revealObserver.observe(el);
  });
}
