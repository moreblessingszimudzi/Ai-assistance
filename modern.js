// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

// Active nav link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.querySelectorAll("a").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    navLinks.classList.remove("open");
  });
});

// Search form
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = {
    location: document.getElementById("location").value,
    type: document.getElementById("type").value,
    price: document.getElementById("price").value,
  };
  console.log("Search:", data); // hook up to listings later
});
