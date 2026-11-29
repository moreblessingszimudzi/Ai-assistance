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
