const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
});
const searchBox = document.getElementById("searchBox"),
  cards = document.querySelectorAll(".blog-card"),
  noResults = document.getElementById("noResults");
if (searchBox) {
  searchBox.addEventListener("input", () => {
    const query = searchBox.value.toLowerCase().trim();
    let visible = 0;
    cards.forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      const match = title.includes(query);
      card.style.display = match ? "block" : "none";
      if (match) visible++;
    });
    noResults.hidden = visible !== 0;
  });
}
const form = document.getElementById("contactForm");
if (form) {
  const nameInput = document.getElementById("name"),
    emailInput = document.getElementById("email"),
    messageInput = document.getElementById("message"),
    nameError = document.getElementById("nameError"),
    emailError = document.getElementById("emailError"),
    messageError = document.getElementById("messageError"),
    successMessage = document.getElementById("successMessage");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";
    [nameInput, emailInput, messageInput].forEach((input) =>
      input.classList.remove("invalid"),
    );
    if (!nameInput.value.trim()) {
      nameError.textContent = "Name is required.";
      nameInput.classList.add("invalid");
      valid = false;
    }
    if (!emailInput.value.trim()) {
      emailError.textContent = "Email is required.";
      emailInput.classList.add("invalid");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      emailError.textContent = "Enter a valid email.";
      emailInput.classList.add("invalid");
      valid = false;
    }
    if (!messageInput.value.trim()) {
      messageError.textContent = "Message is required.";
      messageInput.classList.add("invalid");
      valid = false;
    }
    if (valid) {
      successMessage.textContent = "Message sent successfully!";
      form.reset();
    }
  });
}
const darkModeToggle = document.getElementById("darkModeToggle");
if (darkModeToggle) {
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeToggle.textContent = "☀️";
  }
  darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const enabled = document.body.classList.contains("dark-mode");
    localStorage.setItem("darkMode", enabled ? "enabled" : "disabled");
    darkModeToggle.textContent = enabled ? "☀️" : "🌙";
  });
}
