export function initAnimations() {
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mx = 0;
  let my = 0;

  window.addEventListener("pointermove", (event) => {
    mx = event.clientX / window.innerWidth - 0.5;
    my = event.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  window.addEventListener("click", (event) => {
    const ring = document.createElement("i");
    ring.className = "ring";
    ring.style.left = event.clientX + "px";
    ring.style.top = event.clientY + "px";
    document.body.append(ring);
    window.setTimeout(() => ring.remove(), 900);
  });

  window.addEventListener("load", () => window.setTimeout(() => {
    document.querySelector("#ld").classList.add("out");
  }, 1350));

  function wireStack(containerEl) {
    const imgs = [...containerEl.querySelectorAll("img[data-src]")];
    const hint = containerEl.querySelector(".slot-hint");
    if (!imgs.length) return;

    let loadedCount = 0;
    let checked = 0;
    const loadedImgs = [];

    imgs.forEach(img => {
      img.onload = () => {
        loadedCount++;
        checked++;
        loadedImgs.push(img);
        if (hint) hint.style.display = "none";
        if (loadedImgs.length === 1) img.classList.add("show");
      };
      img.onerror = () => {
        checked++;
        img.remove();
        if (checked === imgs.length && loadedCount === 0 && hint) {
          hint.style.display = "flex";
        }
      };
      img.src = img.dataset.src;
    });

    setInterval(() => {
      if (loadedImgs.length < 2) return;
      const activeIdx = loadedImgs.findIndex(i => i.classList.contains("show"));
      const nextIdx = (activeIdx + 1) % loadedImgs.length;
      if (activeIdx >= 0) loadedImgs[activeIdx].classList.remove("show");
      loadedImgs[nextIdx].classList.add("show");
    }, 4200);
  }

  const io = new IntersectionObserver(a => a.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
  }), { threshold: .12 });

  function wire(root) {
    root.querySelectorAll(".rv:not(.in)").forEach(e => io.observe(e));
    if (RM) return;
    root.querySelectorAll(".tl:not([data-t])").forEach(el => {
      el.dataset.t = 1;
      el.addEventListener("pointermove", e => {
        if (el.classList.contains("fc") && e.pointerType === "touch") return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
        el.style.setProperty("--gx", x * 100 + 50 + "%");
        el.style.setProperty("--gy", y * 100 + 50 + "%");
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  return { RM, wireStack, wire, getPointer: () => ({ mx, my }) };
}
