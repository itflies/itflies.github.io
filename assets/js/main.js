document.addEventListener("DOMContentLoaded", () => {
  // E-Mail-Links zusammensetzen
  const email = "info" + "@" + "itflies.ch";
  document.querySelectorAll(".email-link").forEach((el) => {
    const a = document.createElement("a");
    a.href = "mailto:" + email;
    a.textContent = email;
    el.textContent = "";
    el.appendChild(a);
  });

  // Telefon-Links zusammensetzen
  const phoneHref = "+41" + "56" + "525" + "88" + "12";
  const phoneDisplay = "+41 (0)56 525 88 12";
  document.querySelectorAll(".phone-link").forEach((el) => {
    const a = document.createElement("a");
    a.href = "tel:" + phoneHref;
    a.textContent = phoneDisplay;
    el.textContent = "";
    el.appendChild(a);
  });

  // YouTube Privacy-Click-to-Load
  const ytPlaceholder = document.getElementById("yt-placeholder");
  if (ytPlaceholder) {
    const loadYouTube = () => {
      const iframe = document.createElement("iframe");
      iframe.className = "youtube-iframe";
      iframe.src = "https://www.youtube-nocookie.com/embed/iyF_B9d9l1Q?rel=0&modestbranding=1&autoplay=1";
      iframe.title = "CAD-Angebots-Kalkulator der KALT AG";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      ytPlaceholder.replaceWith(iframe);
    };

    ytPlaceholder.addEventListener("click", loadYouTube);
    ytPlaceholder.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        loadYouTube();
      }
    });
  }

  // Referenzen-Filter
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const refCards = document.querySelectorAll("#references-grid .ref-card");
  if (filterButtons.length && refCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        refCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(/\s+/);
          const show = filter === "all" || categories.includes(filter);
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }
});
