// Live local-time clock in the footer
function tick() {
  document.getElementById("clock").textContent = new Date().toLocaleTimeString(
    [],
    { hour: "2-digit", minute: "2-digit" },
  );
}
tick();
setInterval(tick, 30000);

// Contact form: demo only (no backend)
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.querySelector("button").textContent = "Sent ✓";
});
