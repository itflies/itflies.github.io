function openContactPopup() {
  const popup = document.getElementById("contact-popup");
  if (!popup) return;

  popup.classList.add("is-open");

  const phoneNumber = "+41 (0)56 525 88 12";
  const phoneLink = document.getElementById("phone-link");
  if (phoneLink) {
    const span = phoneLink.querySelector("span");
    if (span) {
      span.textContent = "Telefon: " + phoneNumber;
    } else {
      phoneLink.textContent = "Telefon: " + phoneNumber;
    }
    phoneLink.href = "tel:" + phoneNumber.replace(/[^+\d]/g, "");
  }

  const closeBtn = popup.querySelector(".close-btn");
  if (closeBtn) closeBtn.focus();
}

function closeContactPopup() {
  const popup = document.getElementById("contact-popup");
  if (!popup) return;
  popup.classList.remove("is-open");
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const status = form.querySelector(".form-status");
  const submitBtn = form.querySelector('button[type="submit"]');

  if (status) {
    status.classList.add("is-visible");
    status.textContent = "Ihre Nachricht wird gesendet…";
  }
  if (submitBtn) submitBtn.disabled = true;

  fetch(form.action, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new FormData(form),
  })
    .then((response) => {
      if (response.ok) {
        if (status) {
          status.textContent = "Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.";
        }
        form.reset();
      } else {
        if (status) {
          status.textContent = "Es gab ein Problem beim Senden. Bitte versuchen Sie es später erneut oder schreiben Sie uns per E-Mail.";
        }
      }
    })
    .catch(() => {
      if (status) {
        status.textContent = "Verbindungsfehler beim Senden. Bitte versuchen Sie es später erneut.";
      }
    })
    .finally(() => {
      if (submitBtn) submitBtn.disabled = false;
    });
}

document.addEventListener("DOMContentLoaded", () => {
  const heroTrigger = document.getElementById("btn-anfrage");
  if (heroTrigger) {
    heroTrigger.addEventListener("click", openContactPopup);
  }

  const popup = document.getElementById("contact-popup");
  if (popup) {
    const closeBtn = popup.querySelector(".close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeContactPopup);
    }

    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        closeContactPopup();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popup.classList.contains("is-open")) {
        closeContactPopup();
      }
    });
  }

  document.querySelectorAll(".js-contact-form").forEach((form) => {
    form.addEventListener("submit", handleFormSubmit);
  });
});
