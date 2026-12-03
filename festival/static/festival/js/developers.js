const page = document.querySelector(".developers-page");
const menuButton = document.querySelector("#developers-menu-toggle");
const drawer = document.querySelector("#developers-drawer");

if (page) {
  const revealTargets = [...page.querySelectorAll("[data-reveal]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    page.classList.add("has-reveal");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealTargets.forEach(target => observer.observe(target));
  } else {
    revealTargets.forEach(target => target.classList.add("is-visible"));
  }
}

if (menuButton && drawer) {
  const closeMenu = () => {
    drawer.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  drawer.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}
