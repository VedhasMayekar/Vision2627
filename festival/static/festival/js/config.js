import { eventCategories, pralayEvents } from "./events.js";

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

        eventCategories,
        events: pralayEvents,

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
