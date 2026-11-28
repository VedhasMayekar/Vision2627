const staticBase = JSON.parse(document.getElementById("festival-static-base").textContent);

export const FEST_CONFIG = {
        logos: {
          customHeroPng: "assets/logos/pralay-logo.png",
          navCrest: "assets/logos/shell-logo.png"
        },

        themeVideoUrl: "",
        brochurePdf: "",

        arches: [
          {
            roman: "I",
            title: "Events",
            desc: "Music, dance, strategy and art — forged in the abyss.",
            route: "events",
            images: ["assets/explore/events.jpg"],
            slotLabel: "assets/explore/events.jpg"
          },
          {
            roman: "II",
            title: "The Team",
            desc: "The student visionaries steering Visions from concept to crest.",
            route: "team",
            images: [
              "assets/explore/team-1.jpg",
              "assets/explore/team-2.jpg",
              "assets/explore/team-3.jpg",
              "assets/explore/team-4.jpg"
            ],
            slotLabel: "assets/explore/team-1..4.jpg"
          },
          {
            roman: "III",
            title: "The Tale",
            desc: "What lies in the beginning beyond the end? Read the legend.",
            route: "tale",
            images: ["assets/explore/tale.jpg"],
            slotLabel: "assets/explore/tale.jpg"
          }
        ],

        taleSections: [
          {
            title: "Visions: Where Student Spirit Becomes a Legacy",
            images: [
              "assets/tale/tale-1.jpg",
              "assets/tale/tale-2.jpg",
              "assets/tale/tale-3.jpg",
              "assets/tale/tale-4.jpg",
              "assets/tale/tale-5.jpg"
            ],
            slotLabel: "assets/tale/tale-1..5.jpg",
            paragraphs: [
              "Visions stands as the enduring flagship inter-college festival of SIES College of Arts, Science, and Commerce — decades of student leadership, creativity, and excellence passed down through generations, turning our Sion campus into a confluence of culture and collaboration.",
              "Entirely student-driven, it honours its rich history while forging the future of Mumbai's inter-collegiate festivities."
            ]
          },
          {
            title: "Pralay: The Beginning Beyond The End",
            images: ["assets/tale/pralay-1.jpg", "assets/tale/pralay-2.jpg"],
            slotLabel: "assets/tale/pralay-1..2.jpg",
            paragraphs: [
              "After <em>Brahmand</em> awakened the universe within through the five elements, this year's theme looks toward the cosmic tide that resets the horizon. In ancient philosophy, Pralay is not finality — it is the sacred pause between eras where stagnation dissolves and pure potential rises.",
              "Fractured stone gleaming with molten gold and a luminous nautilus spiral at its core: Pralay celebrates rebirth through craft. Every performance, debate, and design becomes the wave that carves a new beginning."
            ]
          },
          {
            title: "SIES College of Arts, Science & Commerce (Sion, W)",
            images: ["assets/tale/sies-campus.jpg"],
            slotLabel: "assets/tale/sies-campus.jpg",
            paragraphs: [
              "Established in 1960 and affiliated with the University of Mumbai, SIES ASCS (Autonomous) is celebrated for academic distinction and cultural vibrancy — creating a nurturing home for holistic leadership, artistry, and collaboration."
            ]
          }
        ],

        events: [
          { day: "d1", cat: "Business Pitching", title: "Share Market Tank", time: "9:00–11:30 AM", venue: "Auditorium", desc: "A pitching arena where teams trade, bluff and survive a market crisis.", elig: "Teams of 2", prize: "Certificates & trophies", img: "assets/events/share-market.jpg", hue: 200 },
          { day: "d1", cat: "Fine Arts", title: "Rang Riti · Rangoli", time: "9:00 AM–12:00 PM", venue: "Passage", desc: "Freehand rangoli of sacred spirals, symmetry and colour.", elig: "Open to all", prize: "Certificates & trophies", img: "assets/events/rang-riti.jpg", hue: 190 },
          { day: "d1", cat: "Fine Arts", title: "Canvas Ratha · Painting", time: "9:00 AM–12:30 PM", venue: "Room 4", desc: "Live painting on the theme of Pralay.", elig: "Open to all", prize: "Certificates & trophies", img: "assets/events/canvas-ratha.jpg", hue: 210 },
          { day: "d1", cat: "Performing Arts", title: "Nakshatra · Group Dance", time: "11:00 AM–2:30 PM", venue: "Room 2", desc: "Elimination round of formations and tidal storytelling.", elig: "Teams of 4–10", prize: "Main Stage finals slot", img: "assets/events/nakshatra.jpg", hue: 185 },
          { day: "d2", cat: "Media", title: "Pralay Capture · Photowalk", time: "9:30 AM–1:00 PM", venue: "Quadrangle", desc: "Prompt-driven photowalk: light, shadow and a 3-shot story.", elig: "Individual", prize: "Certificates & trophies", img: "assets/events/photowalk.jpg", hue: 205 },
          { day: "d2", cat: "Performing Arts", title: "Tarana · Solo Singing", time: "11:00 AM–3:00 PM", venue: "Auditorium", desc: "Four live minutes, classical to contemporary.", elig: "Solo, valid College ID", prize: "Trophy & finals slot", img: "assets/events/tarana.jpg", hue: 195 },
          { day: "d2", cat: "Literary & Quiz", title: "Trivia Arena", time: "1:30–4:00 PM", venue: "AV Room", desc: "Written prelims, then a live buzzer round.", elig: "Teams of 2", prize: "Certificates & trophies", img: "assets/events/trivia.jpg", hue: 215 },
          { day: "fin", cat: "Flagship Stage", title: "Nakshatra & Tarana Finals", time: "3:30–7:00 PM", venue: "Main Stage", desc: "Top qualifiers clash for the Pralay crown.", elig: "Qualified finalists", prize: "Grand trophy & cash", img: "assets/events/finals.jpg", hue: 40 },
          { day: "fin", cat: "Flagship Stage", title: "Vogue Abyss · Fashion", time: "5:30–8:00 PM", venue: "Main Stage", desc: "Runway couture of bioluminescence, bronze and rebirth.", elig: "Teams of 8–12", prize: "Grand trophy & Best Designer", img: "assets/events/fashion.jpg", hue: 35 }
        ],

        partners: [
          { tier: "Title Sponsor", name: "Title Partner Slot", desc: "Naming rights, main-stage branding and campus-wide digital integration.", logo: "assets/sponsors/title-sponsor.png", url: "" },
          { tier: "Powered By", name: "Co-Sponsor Slot", desc: "Co-branded arena presence across eliminations and finals.", logo: "assets/sponsors/powered-by.png", url: "" },
          { tier: "Youth & Media", name: "Media Partner Slot", desc: "Coverage, reels, interviews and outreach across Mumbai.", logo: "assets/sponsors/media-partner.png", url: "" },
          { tier: "Hospitality & F&B", name: "Stall Partner Slot", desc: "Courtyard stalls and refreshment zones on all festival days.", logo: "assets/sponsors/food-partner.png", url: "" }
        ],

        team: [
          { roman: "I", role: "Executive Core", name: "Chairperson & Vice-Chairs", desc: "Institutional coordination, festival vision and leadership.", photo: "assets/team/core.jpg" },
          { roman: "II", role: "Portfolio", name: "Events & Performing Arts", desc: "Rules, judging panels, auditions and main-stage choreography.", photo: "assets/team/events-head.jpg" },
          { roman: "III", role: "Portfolio", name: "Technical & Web Design", desc: "The Pralay digital experience, portals and audio-visual production.", photo: "assets/team/tech-head.jpg" },
          { roman: "IV", role: "Portfolio", name: "PR, Marketing & Sponsors", desc: "Inter-collegiate contingents and brand partnerships.", photo: "assets/team/pr-head.jpg" },
          { roman: "V", role: "Portfolio", name: "Creatives & Fine Arts", desc: "Installations, thematic decor and the Pralay visual identity.", photo: "assets/team/creatives-head.jpg" },
          { roman: "VI", role: "Portfolio", name: "Logistics & Security", desc: "Venue operations, crowd flow and campus hospitality.", photo: "assets/team/logistics-head.jpg" }
        ]
      };

export function staticAsset(path) {
        if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return new URL(path.replace(/^\/+/, ""), new URL(staticBase, document.baseURI)).href;
}
