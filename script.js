// MENÚ MÓVIL
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cerrar menú al hacer clic en un enlace
  const navLinks = mainNav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// FAQ ACORDEÓN
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");

  button.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach((faq) => faq.classList.remove("active"));

    if (!isActive) {
      item.classList.add("active");
    }
  });
});

// VALIDACIÓN DE FORMULARIO
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    let isValid = true;

    clearErrors();

    if (!name.value.trim()) {
      showError(name, "Por favor, ingresa tu nombre.");
      isValid = false;
    }

    if (!phone.value.trim()) {
      showError(phone, "Por favor, ingresa tu teléfono.");
      isValid = false;
    }

    if (!email.value.trim()) {
      showError(email, "Por favor, ingresa tu correo.");
      isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError(email, "Ingresa un correo válido.");
      isValid = false;
    }

    if (!message.value.trim()) {
      showError(message, "Por favor, escribe tu mensaje.");
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, "Tu mensaje debe tener al menos 10 caracteres.");
      isValid = false;
    }

    if (!isValid) {
      formStatus.textContent = "Revisa los campos marcados antes de enviar.";
      formStatus.style.color = "#b42318";
      return;
    }

    // AQUÍ puedes conectar luego con Formspree, EmailJS, backend propio, etc.
    formStatus.textContent = "Tu solicitud fue validada correctamente. Ahora conecta este formulario con tu sistema de envío.";
    formStatus.style.color = "#2e7d32";

    contactForm.reset();
  });
}

function showError(field, message) {
  const formGroup = field.closest(".form-group");
  const errorElement = formGroup.querySelector(".error-message");
  errorElement.textContent = message;
  field.style.borderColor = "#b42318";
}

function clearErrors() {
  const errorMessages = document.querySelectorAll(".error-message");
  const fields = contactForm.querySelectorAll("input, textarea");

  errorMessages.forEach((error) => {
    error.textContent = "";
  });

  fields.forEach((field) => {
    field.style.borderColor = "";
  });

  formStatus.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}