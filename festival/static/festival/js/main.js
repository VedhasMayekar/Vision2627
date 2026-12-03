import { FEST_CONFIG, staticAsset } from "./config.js";
import { initAnimations } from "./animations.js";
import { startThreeScene } from "./three-scene.js";
import { initChatbot } from "./chatbot.js";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);
const EVENT_CARD_IMAGE_PATHS = [
  "assets/events/poster1.png",
  "assets/events/poster2.png",
  "assets/events/poster3.png",
  "assets/events/poster4.png",
  "assets/events/poster5.png",
  "assets/events/poster6.png"
];
const EVENT_CARD_IMAGE_ORDER = (() => {
  const images = EVENT_CARD_IMAGE_PATHS.slice();
  let seed = 0x5052414c;
  for (let index = images.length - 1; index > 0; index--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const swapIndex = seed % (index + 1);
    [images[index], images[swapIndex]] = [images[swapIndex], images[index]];
  }
  return images;
})();
const { RM, wireStack, wire, getPointer } = initAnimations();
let home = true;

  if (FEST_CONFIG.logos.customHeroPng) {
    const hp = $("#hero-custom-png");
    hp.onload = () => hp.classList.add("ready");
    hp.src = staticAsset(FEST_CONFIG.logos.customHeroPng);
  }
  if (FEST_CONFIG.logos.navCrest) {
    const nc = $("#nav-crest-img");
    nc.onload = () => nc.classList.add("ready");
    nc.src = staticAsset(FEST_CONFIG.logos.navCrest);
  }

  (() => {
    const g = $("#nautilus-o");
    if (!g) return;
    const cx = 506, cy = 186, outerR = 96, innerR = 80, lobes = 16;
    let scallopPath = "";
    for (let i = 0; i < lobes; i++) {
      const a1 = (i / lobes) * Math.PI * 2;
      const aMid = ((i + 0.5) / lobes) * Math.PI * 2;
      const a2 = ((i + 1) / lobes) * Math.PI * 2;
      const x1 = cx + Math.cos(a1) * outerR, y1 = cy + Math.sin(a1) * outerR;
      const xm = cx + Math.cos(aMid) * innerR, ym = cy + Math.sin(aMid) * innerR;
      const x2 = cx + Math.cos(a2) * outerR, y2 = cy + Math.sin(a2) * outerR;
      scallopPath += (i === 0 ? `M${x1.toFixed(1)} ${y1.toFixed(1)} ` : "") +
        `Q${xm.toFixed(1)} ${ym.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
    }
    scallopPath += "Z";

    let ribs = "";
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const x1 = cx + Math.cos(a) * 18, y1 = cy + Math.sin(a) * 18;
      const xc = cx + Math.cos(a + 0.28) * 58, yc = cy + Math.sin(a + 0.28) * 58;
      const x2 = cx + Math.cos(a + 0.12) * 90, y2 = cy + Math.sin(a + 0.12) * 90;
      ribs += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${xc.toFixed(1)} ${yc.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${i % 3 === 0 ? '#ffd166' : '#7ef9ff'}" stroke-opacity=".5" stroke-width="${i % 3 === 0 ? 1.5 : 1}" fill="none"/>`;
    }

    let spiral = "";
    for (let k = 0; k <= 140; k++) {
      const t = (k / 140) * 5.2 * Math.PI;
      const r = 2.2 * Math.exp(0.205 * t);
      const px = cx + Math.cos(t) * r, py = cy + Math.sin(t) * r;
      spiral += (k === 0 ? "M" : "L") + px.toFixed(1) + " " + py.toFixed(1) + " ";
    }

    let droplets = "";
    for (let d = 0; d < 18; d++) {
      const a = (d / 18) * Math.PI * 2 + 0.2;
      const dist = 108 + (d % 3) * 9;
      droplets += `<circle cx="${(cx + Math.cos(a) * dist).toFixed(1)}" cy="${(cy + Math.sin(a) * dist).toFixed(1)}" r="${(1.2 + (d % 3) * 0.9).toFixed(1)}" fill="${d % 4 === 0 ? '#ffd166' : '#9ff9ff'}" opacity=".85"/>`;
    }

    g.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="108" fill="#031530" fill-opacity=".45"/>
      <path d="${scallopPath}" fill="url(#shellGrad)" stroke="#8ef7ff" stroke-width="2.4"/>
      <circle cx="${cx}" cy="${cy}" r="74" fill="none" stroke="#4deeea" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="3 4"/>
      ${ribs}
      <path d="${spiral}" stroke="#ffe29a" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <circle cx="${cx}" cy="${cy}" r="5.5" fill="#fff6d6"/>
      ${droplets}
    `;
  })();

  const archesEl = $("#arches");
  archesEl.innerHTML = FEST_CONFIG.arches.map((a, idx) => `
    <article class="arch fr tl rv" style="transition-delay:${idx * 0.14}s">
      <div class="arch-media">
        <div class="slot-hint">Drop Photo<span><code>${a.slotLabel}</code></span></div>
        ${a.images.map(src => `<img data-src="${staticAsset(src)}" alt="${a.title}">`).join("")}
      </div>
      <div class="sc"></div>
      <div class="n">${a.roman}</div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <button class="btn" data-r="${a.route}" type="button">Enter</button>
    </article>
  `).join("");
  archesEl.querySelectorAll(".arch-media").forEach(wireStack);

  const cinemaEl = $("#cinema-wrap");
  if (FEST_CONFIG.themeVideoUrl) {
    cinemaEl.innerHTML = `
      <div class="cinema-stage">
        <iframe src="${FEST_CONFIG.themeVideoUrl}" title="Visions Pralay Theme Reveal"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>`;
  } else {
    cinemaEl.innerHTML = `
      <div class="cinema-stage cinema-placeholder">
        <div class="eb">Official Theme Reveal · 2026–27</div>
        <h3 class="metal mw">Pralay: The Beginning Beyond The End</h3>
        <p>Insert your YouTube embed link inside <code>FEST_CONFIG.themeVideoUrl</code> in <strong>v.html</strong> to activate the theme reveal film here.</p>
      </div>`;
  }

  const taleEl = $("#tale-cards");
  taleEl.innerHTML = FEST_CONFIG.taleSections.map(sec => `
    <article class="fr rv">
      <div class="tale-stack">
        <div class="slot-hint">Drop Tale Photo(s)<span><code>${sec.slotLabel}</code></span></div>
        ${sec.images.map(src => `<img data-src="${staticAsset(src)}" alt="${sec.title}">`).join("")}
      </div>
      <h3>${sec.title}</h3>
      ${sec.paragraphs.map(p => `<p>${p}</p>`).join("")}
    </article>
  `).join("");
  taleEl.querySelectorAll(".tale-stack").forEach(wireStack);

  const partnersEl = $("#partners-grid");
  partnersEl.innerHTML = FEST_CONFIG.partners.map(sp => `
    <div class="fr cd tl rv">
      <div class="sp-logo-box">
        <div class="slot-hint">Logo<span><code>${sp.logo}</code></span></div>
        <img data-src="${staticAsset(sp.logo)}" alt="${sp.name}">
      </div>
      <div class="eb">${sp.tier}</div>
      <h3>${sp.name}</h3>
      <p>${sp.desc}</p>
      ${sp.url ? `<a class="btn" href="${sp.url}" target="_blank" rel="noopener">Visit Partner</a>` : ""}
    </div>
  `).join("");
  partnersEl.querySelectorAll(".sp-logo-box").forEach(wireStack);

  const teamEl = $("#team-grid");
  teamEl.innerHTML = FEST_CONFIG.teamSections.map(section => `
    <section class="team-section ${escapeHtml(section.className)}" aria-labelledby="team-${escapeHtml(section.className)}">
      <h2 class="team-section-title rv" id="team-${escapeHtml(section.className)}">${escapeHtml(section.title)}</h2>
      ${section.portfolios.map(portfolio => `
        <div class="team-portfolio">
          ${section.showPortfolioHeadings ? `<h3 class="team-portfolio-title rv">${escapeHtml(portfolio.title)}</h3>` : ""}
          <div class="team-members${portfolio.members.length === 2 ? " team-members--pair" : ""}">
            ${portfolio.members.map((member, memberIndex) => {
              const initials = member.name.split(/\s+/).map(part => part[0]).slice(0, 2).join("");
              return `
                <article class="team-card fr cd rv" style="--team-stagger-delay:${80 + memberIndex * 90}ms">
                  <div class="tm-avatar">
                    <span class="team-initials" aria-hidden="true">${escapeHtml(initials)}</span>
                    ${FEST_CONFIG.teamPortraitsEnabled ? `<img data-src="${escapeHtml(staticAsset(member.photo))}" alt="${escapeHtml(member.name)}">` : ""}
                  </div>
                  <h3>${escapeHtml(member.name)}</h3>
                  <p class="team-designation">${escapeHtml(member.designation)}</p>
                  <p class="team-character"><span>Ocean character</span>${escapeHtml(member.character)}</p>
                  <p class="team-bio">${escapeHtml(member.bio)}</p>
                </article>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}
    </section>
  `).join("");
  teamEl.querySelectorAll(".tm-avatar img[data-src]").forEach(img => {
    img.onerror = () => img.remove();
    img.src = img.dataset.src;
  });

  function go(r) {
    $$(".view").forEach(v => v.classList.toggle("on", v.id === "v-" + r));
    $$(".nl[data-r]").forEach(b => b.classList.toggle("act", b.dataset.r === r));
    $("#dr").classList.remove("open");
    $("#tg").setAttribute("aria-expanded", "false");
    home = r === "home";
    scrollTo({ top: 0, behavior: "instant" });
    wire($("#v-" + r));
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-r]");
    if (b) { e.preventDefault(); go(b.dataset.r); }
  });

  $("#tg").onclick = () => {
    const open = $("#dr").classList.toggle("open");
    $("#tg").setAttribute("aria-expanded", String(open));
  };
  $("#ddb").onclick = e => { e.stopPropagation(); $("#dd").classList.toggle("open"); };
  document.addEventListener("click", () => $("#dd").classList.remove("open"));

  if (!RM) {
    const hero = $(".hero");
    const logo = $("#logo");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    hero.addEventListener("pointermove", e => {
      if (innerWidth <= 991 || !finePointer.matches) {
        logo.style.transform = "";
        return;
      }
      logo.style.transform = `translate3d(${(e.clientX / innerWidth - .5) * 16}px,${(e.clientY / innerHeight - .5) * 10}px,0)`;
    });
  }

  function showEventDetails(ev) {
    $("#mt").textContent = ev.title;
    const facts = ev.facts.map(fact =>
      `<li class="event-detail-meta">${escapeHtml(fact)}</li>`
    ).join("");
    const rules = ev.rules.map(rule =>
      `<li class="event-detail-rule">${escapeHtml(rule)}</li>`
    ).join("");
    $("#mb").innerHTML = `
      <li class="event-detail-meta"><b>CATEGORY</b> ${escapeHtml(ev.category)}</li>
      <li class="event-detail-meta"><b>EVENT TYPE</b> ${escapeHtml(ev.type)}</li>
      <li class="event-detail-meta"><b>REGISTRATION FEE</b> ${escapeHtml(ev.fee)}</li>
      ${facts}
      <li class="event-detail-heading">Description</li>
      <li class="event-detail-description">${escapeHtml(ev.description)}</li>
      <li class="event-detail-heading">Rules &amp; Regulations</li>
      ${rules}`;
    $("#mo").classList.add("open");
  }

  function renderEvents(filter) {
    const categories = filter === "all"
      ? FEST_CONFIG.eventCategories
      : FEST_CONFIG.eventCategories.filter(category => category === filter);
    $("#ev").innerHTML = categories.map(category => `
      <section class="event-category" aria-label="${escapeHtml(category)} events">
        <h3 class="metal rv">${escapeHtml(category)}</h3>
        <div class="eg">
          ${FEST_CONFIG.events.map((ev, index) => ({ ev, index }))
            .filter(({ ev }) => ev.category === category)
            .map(({ ev, index }) => `
              <article class="fc tl rv" tabindex="0" role="group"
                aria-label="${escapeHtml(ev.title)}. Press Enter to flip the event card."
                data-event-index="${index}">
                <div class="fi">
                  <div class="ff fr">
                    <div class="bn sc" style="background-color:hsl(${ev.hue} 70% 12%)">
                      <img data-event-image src="${escapeHtml(staticAsset(EVENT_CARD_IMAGE_ORDER[index % EVENT_CARD_IMAGE_ORDER.length]))}" alt="" loading="lazy" decoding="async">
                      <span>${escapeHtml(ev.type)}</span>
                    </div>
                    <div class="fb2">
                      <div>
                        <h4>${escapeHtml(ev.title)}</h4>
                        <div class="event-card-category">${escapeHtml(ev.category)}</div>
                        <div class="event-card-fee"><b>Registration fee:</b> ${escapeHtml(ev.fee)}</div>
                      </div>
                      <div class="hn">Tap to unveil ↻</div>
                    </div>
                  </div>
                  <div class="fb fr">
                    <div class="event-card-content">
                      <h5>${escapeHtml(ev.title)}</h5>
                      <p class="event-card-description">${escapeHtml(ev.description)}</p>
                      ${ev.facts.map(fact => `<p class="event-card-fact">${escapeHtml(fact)}</p>`).join("")}
                      <p class="event-card-fact"><b>Registration fee:</b> ${escapeHtml(ev.fee)}</p>
                    </div>
                    <button class="btn event-details" type="button" data-event-index="${index}">
                      Full details &amp; rules
                    </button>
                    <div class="hn">Tap to return ↻</div>
                  </div>
                </div>
              </article>
            `).join("")}
        </div>
      </section>
    `).join("");

    $$("#ev .bn img[data-event-image]").forEach(image => {
      image.onerror = () => image.remove();
    });

    $$("#ev .fc").forEach(card => {
      const eventIndex = Number(card.dataset.eventIndex);
      card.onclick = e => {
        if (e.target.closest(".event-details")) return;
        card.classList.toggle("flip");
      };
      card.onkeydown = e => {
        if (e.target.closest(".event-details")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.classList.toggle("flip");
        }
      };
      card.querySelector(".event-details").onclick = e => {
        e.stopPropagation();
        showEventDetails(FEST_CONFIG.events[eventIndex]);
      };
    });
    wire($("#ev"));
  }

  $$(".pill").forEach(b => {
    b.onclick = () => {
      $$(".pill").forEach(x => x.classList.toggle("act", x === b));
      renderEvents(b.dataset.f);
    };
  });
  renderEvents("all");
  wire(document);
  initChatbot();

  const rules = [
    "A valid College ID for the current academic year is mandatory for entry.",
    "Proper, decent dress code must be followed inside the premises.",
    "No crop tops without jackets, ripped jeans, low-waist attire, shorts or dresses above the knee.",
    "No pointed heels, vests or hazardous accessories.",
    "No vulgarity or obscenity in any stage or off-stage event.",
    "Smoking, alcohol, tobacco or drugs in any form are strictly prohibited.",
    "Power banks, chargers, sprays, lighters, deodorants and sharp objects are not allowed.",
    "Outside eatables, water bottles, paints and polythene are restricted.",
    "Valuables are at your own risk; Team Visions and management are not liable for loss.",
    "Judges' and Organizing Committee decisions are final."
  ];
  const br = [
    "<b>Festival:</b> SIES Visions 2026–27 — Pralay: The Beginning Beyond The End.",
    "<b>Eligibility:</b> Junior &amp; Degree College students with valid College ID.",
    "<b>Contingent Leaders:</b> Register your contingent to earn cross-realm PR points.",
    "<b>Reporting:</b> Report 45 minutes before your slot.",
    "<b>Scoring:</b> 1st +500, 2nd +300, 3rd +150, Participation +50.",
    "<b>Audio &amp; Props:</b> Submit tracks 48 hours prior; fire, water and glass props are prohibited."
  ];

  const om = (t, l) => {
    $("#mt").textContent = t;
    $("#mb").innerHTML = l.map(i => `<li>${i}</li>`).join("");
    $("#mo").classList.add("open");
  };
  const cm = () => $("#mo").classList.remove("open");

  $("#rules").onclick = () => om("Rules & Regulations", rules);
  $("#broch").onclick = () => {
    if (FEST_CONFIG.brochurePdf) window.open(staticAsset(FEST_CONFIG.brochurePdf), "_blank", "noopener");
    else om("Pralay Brochure", br);
  };
  $("#mx").onclick = cm;
  $("#mo").onclick = e => { if (e.target.id === "mo") cm(); };
  addEventListener("keydown", e => e.key === "Escape" && cm());

window.addEventListener("load", () => {
  startThreeScene(() => ({ home, ...getPointer(), RM }));
});
