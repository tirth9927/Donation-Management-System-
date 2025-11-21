// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Smooth scroll for nav links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    navMenu.classList.remove("active"); // Close menu on link click (mobile)
  });
});

// Donate section validation
const donateForm = document.getElementById("donate-form");
const customAmountInput = document.getElementById("custom-amount");
const donateError = document.getElementById("donate-error");
const presetButtons = document.querySelectorAll(".preset-amt");

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    customAmountInput.value = btn.dataset.amount;
    donateError.textContent = "";
  });
});

donateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = customAmountInput.value.trim();
  if (!/^\d+$/.test(value) || Number(value) <= 0) {
    donateError.textContent = "Please enter a valid positive number.";
    return;
  }
  donateError.textContent = "";
  alert(`Thank you for your donation of ₹${value}!`);
  donateForm.reset();
});

// Contact form validation
const contactForm = document.getElementById("contact-form");
const contactError = document.getElementById("contact-error");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  contactError.textContent = "";

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    contactError.textContent = "Please fill out all fields.";
    return;
  }

  // Basic email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    contactError.textContent = "Please enter a valid email address.";
    return;
  }

  alert("Thank you for contacting us, " + name + "!");
  contactForm.reset();
});
