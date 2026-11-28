// Mobile navigation, footer date, and accessible contact form validation.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      nav.classList.toggle("open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const fields = [
    { id: "name", message: "Please enter your name.", test: (v) => v.trim().length > 0 },
    { id: "email", message: "Enter a valid email address.", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    { id: "message", message: "Please write a message.", test: (v) => v.trim().length > 0 }
  ];

  function validateField(field) {
    const input = document.getElementById(field.id);
    const error = document.getElementById(`${field.id}-error`);
    const valid = field.test(input.value);
    input.setAttribute("aria-invalid", String(!valid));
    error.textContent = valid ? "" : field.message;
    return valid;
  }
  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    input.addEventListener("blur", () => validateField(field));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    status.textContent = "Form validation successful! This demo does not send your message. Connect a form service to enable delivery.";
    form.reset();
    fields.forEach((field) => {
      document.getElementById(field.id).removeAttribute("aria-invalid");
      document.getElementById(`${field.id}-error`).textContent = "";
    });
  });
});
