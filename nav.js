(function () {
  if (window.__fbbNavBound) return;
  window.__fbbNavBound = true;

  var DESKTOP = window.matchMedia("(min-width: 1301px)");

  function init() {
    var hamburger = document.getElementById("navHamburger");
    var navMenu = document.getElementById("navMenu");
    if (!hamburger || !navMenu || hamburger.dataset.bound === "true") return;
    hamburger.dataset.bound = "true";

    function setOpen(isOpen) {
      hamburger.classList.toggle("open", isOpen);
      navMenu.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    }

    hamburger.addEventListener("click", function () {
      setOpen(!navMenu.classList.contains("open"));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (!DESKTOP.matches) setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        setOpen(false);
        hamburger.focus();
      }
    });

    if (DESKTOP.addEventListener) {
      DESKTOP.addEventListener("change", function (event) {
        if (event.matches) setOpen(false);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
