// Dynamic Clock
function updateClock() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit' 
  };
  document.getElementById("clock").textContent = now.toLocaleString("en-US", options);
}
setInterval(updateClock, 1000);
updateClock(); // run immediately

// Form validation
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields.");
    e.preventDefault();
  } else {
    alert("Message sent successfully!");
  }
});
