document.addEventListener("DOMContentLoaded", () => {
  const footerText = document.getElementById("footer-text");
  if (footerText) {
    const year = new Date().getFullYear();
    footerText.textContent = `© ${year} itFlies GmbH. Alle Rechte vorbehalten.`;
  }
});
