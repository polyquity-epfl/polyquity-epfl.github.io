// phone menu: the button shows ☰ when closed and ✕ when open
(function () {
  const toggle = document.getElementById("navbar-toggle");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open.toString());
    toggle.setAttribute("aria-label", open ? "fermer le menu" : "ouvrir le menu");
    toggle.classList.toggle("fa-bars", !open);
    toggle.classList.toggle("fa-xmark", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// past events: poster grid or list, remembered per visitor
(function () {
  const past = document.querySelector(".events.past");
  const toggle = document.querySelector(".layout-toggle");
  if (!past || !toggle) return;

  function apply(layout) {
    past.classList.toggle("as-list", layout === "list");
    for (const button of toggle.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", (button.dataset.layout === layout).toString());
    }
  }

  let saved = null;
  try {
    saved = localStorage.getItem("events-layout");
  } catch (e) {}
  // without a saved choice: list on phones (posters would be one per screen), grid elsewhere
  const phone = window.matchMedia("(max-width: 600px)").matches;
  apply(saved || (phone ? "list" : "grid"));
  toggle.hidden = false;

  toggle.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;
    apply(button.dataset.layout);
    try {
      localStorage.setItem("events-layout", button.dataset.layout);
    } catch (e) {}
  });
})();
