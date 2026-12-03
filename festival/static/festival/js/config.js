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

        teamPortraitsEnabled: false,

        teamSections: [
          {
            title: "President",
            className: "team-section--president",
            portfolios: [{
              members: [{
                name: "Shlok Khatu",
                designation: "President / Chairperson of PRH",
                character: "Megalodon",
                photo: "assets/team/shlok-khatu.jpg",
                bio: "Like the mighty Megalodon, Shlok believes in making his presence felt, taking on challenges head-on and never backing away when the waters get rough. Being the President of VISIONS has taught him that leadership is not just about taking charge, but also about standing by his team, bringing everyone together and making things happen. With determination and the ability to think on his feet, he navigates challenges and finds a way through every storm. He believes in creating waves that leave a lasting impression rather than simply going with the tide."
              }]
            }]
          },
          {
            title: "Vice President",
            className: "team-section--vice-president",
            portfolios: [{
              members: [{
                name: "Soham Rai",
                designation: "Vice President",
                character: "The Nautilus",
                photo: "assets/team/soham-rai.jpg",
                bio: "A symbol of evolution, wisdom, adaptability and quiet ambition, the Nautilus reflects Soham's belief that growth is a continuous journey. Every experience adds a new layer of perspective, resilience and purpose. As Vice President of VISIONS 2026–27, he strives to navigate the unpredictable tides of leadership with foresight, turn challenges into stepping stones and bring people together towards a shared vision. In the vast ocean of PRALAY, he represents continuous evolution, finding strength in every new depth and reminding everyone that the greatest journeys are those in which growth never stops."
              }]
            }]
          },
          {
            title: "Chairpersons",
            className: "team-section--chairpersons",
            showPortfolioHeadings: true,
            portfolios: [
              {
                title: "Finance",
                members: [{
                  name: "Swaraj Pradhan",
                  designation: "Chairperson of Finance",
                  character: "Octopus",
                  photo: "assets/team/swaraj-pradhan.jpg",
                  bio: "Known for its exceptional intelligence, adaptability and ability to navigate complex situations with remarkable precision, the Octopus reflects Swaraj's approach to leadership. He combines strategic thinking with resourcefulness, managing multiple challenges, making calculated decisions and finding solutions when situations become complicated. As Chairperson of Finance, he brings structure to numbers, clarity to planning and strategy to every decision, ensuring that resources are utilised effectively. At PRALAY, he is the mind behind the numbers, turning financial possibilities into reality and ensuring that every big vision has a solid foundation."
                }]
              },
              {
                title: "Logistics",
                members: [{
                  name: "Swara Acharekar",
                  designation: "Chairperson of Logistics",
                  character: "The Orca",
                  photo: "assets/team/swara-acharekar.jpg",
                  bio: "The Orca represents intelligence, leadership, strategy and strength. Known for its strong sense of community, it leads its pod through coordination and communication. Much like the Orca, Swara believes leadership is about bringing people together and making everyone feel valued. As Chairperson of Logistics, she strives to be adaptable, decisive and meticulous in navigating responsibilities. She believes in leading from within the team rather than simply commanding from above. In the vast ocean of PRALAY, she is the Orca that leads with purpose while standing strong with her pod."
                }]
              },
              {
                title: "Marketing",
                members: [{
                  name: "Harsh",
                  designation: "Chairperson of Marketing",
                  character: "Swordfish",
                  photo: "assets/team/harsh.jpg",
                  bio: "The Swordfish represents boldness, confidence and determination. Harsh believes in facing every challenge with strength and focus, giving his best in everything he does. Much like a Swordfish moving swiftly through the vast ocean with power and precision, he aims to lead fearlessly, overcome obstacles and inspire those around him. His goal is to turn challenges into opportunities and make a strong, lasting impact on the festival."
                }]
              },
              {
                title: "Programming",
                members: [{
                  name: "Aradhana Gupta",
                  designation: "Chairperson of Programming",
                  character: "Manta Ray",
                  photo: "assets/team/aradhana-gupta.jpg",
                  bio: "Known for its intelligence, grace and ability to navigate vast waters with effortless precision, the Manta Ray reflects Aradhana's approach to leadership. She balances sharp thinking with an easygoing personality, knowing when to take charge, adapt and make things happen. As Chairperson of Programming, she brings together ideas, people and possibilities, turning a seemingly chaotic mix into something that flows seamlessly. At PRALAY, she is the force behind experiences that are not just planned, but truly come alive."
                }]
              }
            ]
          },
          {
            title: "Vice Chairpersons",
            className: "team-section--vice-chairpersons",
            showPortfolioHeadings: true,
            portfolios: [
              {
                title: "Finance",
                members: [{
                  name: "Bhavana Ganesh",
                  designation: "Vice Chairperson of Finance",
                  character: "The Ocean Tide",
                  photo: "assets/team/bhavana-ganesh.jpg",
                  bio: "The Ocean Tide represents steadiness, balance and quiet strength. As Vice Chairperson of Finance, Bhavana strives to bring balance, responsibility and purpose to every financial decision, ensuring that resources flow towards a greater vision. With a calm yet determined approach, she believes that even the smallest contribution can create waves of change. Like the ocean that transforms with every tide, she embraces challenges as opportunities to create something extraordinary."
                }]
              },
              {
                title: "Logistics",
                members: [
                  {
                    name: "Adarsh Salvi",
                    designation: "Vice Chairperson of Logistics",
                    character: "The Flying Fish",
                    photo: "assets/team/adarsh-salvi.jpg",
                    bio: "The Flying Fish embodies agility, quick thinking and adaptability. Known for rising above the waves when the waters become challenging, it never allows changing currents to hold it back. Much like Adarsh, it thrives under pressure, tackles unexpected hurdles head-on and finds solutions when plans take an unexpected turn. With a sharp mind and a composed approach, he knows when to adapt, when to act and how to keep things moving. In the unpredictable ocean of PRALAY, he is the Flying Fish: quick to respond, bold enough to rise and always ready to take on the next wave."
                  },
                  {
                    name: "Aryan Sandu",
                    designation: "Vice Chairperson of Logistics",
                    character: "The Shark",
                    photo: "assets/team/aryan-sandu.jpg",
                    bio: "The Shark symbolises strength, confidence and sharp instincts. It represents a leader who stays alert and fearless even in challenging waters. As Vice Chairperson of Logistics, Aryan believes in leading through teamwork, discipline and quick decision-making, ensuring that his team stands strong through every challenge. In the vast ocean of PRALAY, he is the Shark that leads with courage and protects his crew."
                  },
                  {
                    name: "Shravan Prabhu",
                    designation: "Vice Chairperson of Logistics",
                    character: "The Cuttlefish",
                    photo: "assets/team/shravan-prabhu.jpg",
                    bio: "The Cuttlefish represents adaptability, intelligence and creativity. Shravan believes in observing his surroundings, adapting to different situations and finding creative ways to approach challenges. Its ability to change colours and patterns reflects his interest in creativity, visual storytelling and exploring different perspectives. As Vice Chairperson of Logistics, handling Photography, Videography and Design, he hopes to capture the essence of VISIONS and contribute to creating experiences that stay with people. In the vast ocean of PRALAY, he is the Cuttlefish, embracing change, finding creativity in the unexpected and adapting to every new beginning."
                  }
                ]
              },
              {
                title: "Marketing",
                members: [
                  {
                    name: "Nidhi",
                    designation: "Vice Chairperson of Marketing",
                    character: "The Seahorse",
                    photo: "assets/team/nidhi.jpg",
                    bio: "The Seahorse represents uniqueness, confidence and determination. Nidhi brings creativity, dedication and fresh perspectives to everything she does. Just as a Seahorse gracefully navigates the vast ocean, she aims to face challenges with patience, handle responsibilities with confidence and turn ideas into action. Her goal is to explore new possibilities, contribute meaningfully to her team and leave a lasting impression."
                  },
                  {
                    name: "Prisha Doshi",
                    designation: "Vice Chairperson of Marketing",
                    character: "The Whale",
                    photo: "assets/team/prisha-doshi.jpg",
                    bio: "The Whale represents strength, confidence and the ability to make a lasting impact. Prisha believes in thinking big, building meaningful connections and recognising the power of teamwork. Much like a whale commanding attention in the vast ocean, she aims to bring bold ideas, creativity and a strong presence to everything she does. Her goal is to create opportunities, inspire her team and leave a lasting impression."
                  }
                ]
              },
              {
                title: "PRH (Publicity, Registration and Hospitality)",
                members: [
                  {
                    name: "Greshi Singh",
                    designation: "Vice Chairperson of PRH",
                    character: "The Jellyfish",
                    photo: "assets/team/greshi-singh.jpg",
                    bio: "The Jellyfish represents grace, adaptability, creativity and a vibrant spirit. Known for its energetic personality, enthusiastic approach and ability to connect with others, it reflects Greshi's belief in bringing fresh ideas and making every moment count. Much like the Jellyfish, she moves through challenges with ease, adapts to changing situations and carries a unique charm that makes her stand out. As Vice Chairperson of Publicity, Registration and Hospitality, she strives to bring creativity, seamless coordination and boundless energy to the team. She believes leadership is about inspiring others, building strong connections and creating an environment where everyone feels valued. In the vast ocean of PRALAY, she is the Jellyfish that glows with its own light, moves with confidence and adds a little magic to every wave."
                  },
                  {
                    name: "Poorvi Jyoti",
                    designation: "Vice Chairperson of PRH",
                    character: "The Starfish",
                    photo: "assets/team/poorvi-jyoti.jpg",
                    bio: "The Starfish represents adaptability and the ability to find a way through changing tides. Poorvi brings creativity to everything she does, along with a curious mind that never stops exploring and the determination to emerge stronger from every challenge. Much like its five arms, she embraces different perspectives, builds meaningful connections and brings people together while staying true to herself. She hopes to make waves through her ideas, energy and the connections she creates."
                  },
                  {
                    name: "Rudraa Adiyodi",
                    designation: "Vice Chairperson of PRH",
                    character: "The Siren",
                    photo: "assets/team/rudraa-adiyodi.jpg",
                    bio: "The Siren represents confidence, adaptability, ambition and influence. Much like the Siren, Rudraa carries a captivating presence, with the ability to connect with people and make her voice heard. As Vice Chairperson of PRH, she believes in bringing people together, building meaningful connections and guiding her team through every tide and challenge. She strives to lead with confidence, take accountability and ensure that every individual feels valued and included. In the vast ocean of PRALAY, she is the Siren who creates waves, inspires her pod and leaves an unforgettable impact wherever she goes."
                  }
                ]
              },
              {
                title: "Programming",
                members: [
                  {
                    name: "Ruhi Poojari",
                    designation: "Vice Chairperson of Programming",
                    character: "The Lionfish",
                    photo: "assets/team/ruhi-poojari.jpg",
                    bio: "The Lionfish represents individuality, creativity and confidence. Ruhi embraces her uniqueness and strives to stand out through her ideas and approach. She carries a mind full of ideas, an eye for unique details and the enthusiasm to turn even the smallest thought into something extraordinary. Much like its vibrant fins, she brings different ideas, perspectives and people together, balancing multiple responsibilities while navigating changing tides. She hopes to make waves through her creativity, leadership and the unforgettable experiences she creates."
                  },
                  {
                    name: "Tanisha Bote",
                    designation: "Vice Chairperson of Programming",
                    character: "Bioluminescence",
                    photo: "assets/team/tanisha-bote.jpg",
                    bio: "Bioluminescence represents the ability to create light in the darkest depths. Tanisha believes in carving her own path rather than waiting for opportunities to come her way. She welcomes new ideas, explores possibilities and views challenges as opportunities to grow. A curious mind, a willingness to embrace creativity and the determination to turn thoughts into action define her approach. She believes in bringing people together, creating meaningful experiences and making every effort count. Though she may not always be the loudest presence, she hopes to leave a little light wherever she goes."
                  },
                  {
                    name: "Vidhhi Sharma",
                    designation: "Vice Chairperson of Programming",
                    character: "The Dolphin",
                    photo: "assets/team/vidhhi-sharma.jpg",
                    bio: "The Dolphin represents sociability, curiosity, energy and adaptability. Vidhhi enjoys being around people, exploring new experiences, taking initiative and getting things done. She values creativity, teamwork and the excitement of navigating unexpected situations. As Vice Chairperson of Programming, she hopes to bring the same energy and enthusiasm to everything she does."
                  }
                ]
              }
            ]
          }
        ]
      };

export function staticAsset(path) {
        if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return new URL(path.replace(/^\/+/, ""), new URL(staticBase, document.baseURI)).href;
}
