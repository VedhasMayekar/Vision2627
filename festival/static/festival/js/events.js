export const eventCategories = [
  "Performing Arts",
  "Informals",
  "Fine Arts",
  "Literary Arts",
  "Digital Events",
  "Sports and Gaming"
];

const hues = {
  "Performing Arts": 190,
  Informals: 180,
  "Fine Arts": 200,
  "Literary Arts": 215,
  "Digital Events": 205,
  "Sports and Gaming": 195
};

const event = (category, type, title, fee, description, rules, facts = []) => ({
  category,
  type,
  title,
  fee,
  description,
  rules,
  facts,
  hue: hues[category]
});

export const pralayEvents = [
  event("Performing Arts", "SOLO DANCE (CLASSICAL)", "TĀLAM", "₹100 per participant",
    `Where every Mudra tells a tale and every step mirrors a wave, immerse yourself in an
ocean of emotions and a tide of expressions, celebrating the timeless art of Classical
dance.`,
    [
      "1. The participants must carry a valid college ID and must report 1 hour prior to the event.",
      "2. There will be two rounds: elimination round and final round.",
      "3. Participants can perform any classical dance form of their choice, and only pure classical songs and attire will be considered.",
      "4. Dance performances must be different for both elimination and final rounds.",
      "5. The time limit for both rounds is 3 to 4 minutes.",
      "6. The participants have to submit their audio in an mp3 file prior to the event.",
      "7. A participant using vulgar music, abusive language or profanities will be disqualified; exceeding the time limit will also lead to disqualification.",
      "8. Any vulgarity in costumes will not be accepted.",
      "9. Judge’s decisions are final, including in cases of disputes, rule violations and timing issues."
    ],
    ["Rounds: 2 (elimination and final)", "Duration: 3 to 4 minutes per round"]),
  event("Performing Arts", "SOLO DANCE (WESTERN)", "SEAS THE BEAT", "₹100 per participant",
    `Make waves, break limits and own the floor! Dive into a sea of beats, where hip-hop,
popping, locking, and freestyle collide in an explosion of rhythm and creativity.`,
    [
      "1. The participants must carry a valid college ID.",
      "2. Participants have to report 1 hour prior to the event.",
      "3. There will be two rounds: elimination round and final round.",
      "4. Dance performances must be different for both elimination and final rounds.",
      "5. Participants can choose any western dance performance of their choice.",
      "6. Time limit for both rounds is 2 to 3 minutes.",
      "7. The audio tracks should be submitted prior to the event via a pen-drive or mp3 file.",
      "8. A participant using abusive language or profanities will be disqualified; exceeding the time limit will also lead to disqualification.",
      "9. Any vulgar steps, songs, or costumes will not be accepted.",
      "10. Judge’s decisions are final, including in cases of disputes, rule violations and timing issues."
    ],
    ["Rounds: 2 (elimination and final)", "Duration: 2 to 3 minutes per round"]),
  event("Performing Arts", "GROUP DANCE", "ZALE", "₹50 per participant",
    `Every wave carries a rhythm of its own,
Yet together they create the ocean's eternal melody.
Let your movements intertwine, your expressions flow,
And your collective artistry paint a story as boundless as the sea.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants are expected to be at the venue 1 hour prior to the event.",
      "3. The number of members in each group should be a minimum of 4 and a maximum of 10.",
      "4. There will be two rounds: elimination round and final round.",
      "5. Groups can perform any dance style of their choice.",
      "6. The time limit for both rounds is 5 to 7 minutes.",
      "7. Dance performances must be different for both elimination and final rounds.",
      "8. The participants have to submit their audio file through a pen drive only, prior to the event.",
      "9. Any group using inappropriate or abusive language, songs, profanities, or actions will be disqualified.",
      "10. If the participants exceed the time limit, they will be disqualified.",
      "11. Judge’s decisions are final, including in cases of disputes, rule violations and timing issues."
    ],
    ["Team size: 4 to 10", "Rounds: 2 (elimination and final)", "Duration: 5 to 7 minutes per round"]),
  event("Performing Arts", "RAP", "KYA BOLTI PUBLIC?", "₹100",
    `From the streets to the stage, let the voices roar,
Every beat brings a battle, every bar demands more,
Kya Bolti Public? Let your words create a storm,
Where tides meet talent and rap takes a new form.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants are expected to be at the venue 1 hour prior to the event.",
      "3. Time limit for performance is 2 to 3 minutes.",
      "4. Participants can perform any rap performance of their choice. There will be only one round.",
      "5. The audio tracks should be submitted prior to the event via pen drive or mp3 file.",
      "6. No accompanists are allowed on stage.",
      "7. If the participants exceed the time limit, they will be disqualified.",
      "8. The judge’s decision will be final.",
      "9. A participant using abusive or offensive language, profanities, actions, engaging in malpractice, or hurting the sentiments of other participants will be disqualified."
    ],
    ["Rounds: 1", "Duration: 2 to 3 minutes"]),
  event("Performing Arts", "INSTRUMENTAL DUO", "Sur Pravah", "₹80 per team",
    `Two sounds come together, two rhythms align,
where every note flows, and every beat intertwines.
Let your harmonies bloom where the currents align.`,
    [
      "1. Category: Open performance.",
      "2. The participants must carry a valid college ID.",
      "3. Participants have to report 1 hour prior to the event.",
      "4. This is a duo event where two instrumentalists perform their set. There will be only one round.",
      "5. The participants can play any musical instrument of their choice.",
      "6. Time limit for every performance: 3 to 5 minutes.",
      "7. Participants have to carry the instrument they will be playing.",
      "8. Once called, the participants must check their instrument’s connectivity (if electrical).",
      "9. Any harm to the instrument will not be the responsibility of the organizers.",
      "10. The use of background music is not allowed.",
      "11. A participant engaging in any malpractice shall be disqualified; exceeding the time limit will also lead to disqualification."
    ],
    ["Participants: 2 instrumentalists per team", "Rounds: 1", "Duration: 3 to 5 minutes"]),
  event("Performing Arts", "SOLO SINGING", "SARGAM", "₹100 per participant",
    `When the storm fades away, Let your music remain,
A melody of hope dancing through every refrain.
Sing with your soul, and let joy rise again.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants have to report 1 hour before the event.",
      "3. Two rounds: elimination round and final round.",
      "4. The participants can sing any song of their choice (any style).",
      "5. Performance of both elimination and finals should be different.",
      "6. Time limit for both rounds: 3 to 5 minutes.",
      "7. Use of English, Hindi, or any regional language is allowed.",
      "8. The audio track should be submitted prior to the event via an MP3 file.",
      "9. A participant using offensive language or actions, profanities, or engaging in any malpractice shall be disqualified.",
      "10. If the participants exceed the time limit, they will be disqualified."
    ],
    ["Rounds: 2 (elimination and final)", "Duration: 3 to 5 minutes per round"]),
  event("Performing Arts", "MONOACT", "CHEHRE PE CHEHRA", "₹80 per participant",
    `From the silence that follows, let a voice arise,
With stories deeper than oceans and emotions that rise.
One performer, one universe, a thousand skies.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants are expected to be at the venue 1 hour before the event.",
      "3. There will be two rounds: an elimination round and a final round.",
      "4. The time limit for both rounds is 4 to 6 minutes.",
      "5. Participants can perform any act or storyline of their choice.",
      "6. Use of Hindi, English, or any other regional language is allowed.",
      "7. If participants exceed the time limit, they will be disqualified.",
      "8. Audio tracks (if any) must be checked prior to the performance.",
      "9. Participants using offensive language or slurs, or any vulgarity in dialogue, costumes, or actions, will be disqualified."
    ],
    ["Rounds: 2 (elimination and final)", "Duration: 4 to 6 minutes per round"]),
  event("Performing Arts", "GROUP SKIT", "NATYA SANGAM", "40 per participant",
    `From scattered waves, a new world takes flight,
Where different voices come together just right.
Weave your stories and let them shine bright.`,
    [
      "1. A valid college ID is mandatory for all participants.",
      "2. Participants are expected to report to the venue 1 hour before the event.",
      "3. Each team must consist of a minimum of 3 and a maximum of 10 members.",
      "4. There will be only one round.",
      "5. The theme is open; teams may perform any skit of their choice that depicts a story.",
      "6. The time limit for the skit is 8 to 10 minutes.",
      "7. Participants must submit their audio file (if any) via pen drive or MP3 file prior to the event.",
      "8. Any group using inappropriate or abusive language, profanities, or actions will be disqualified.",
      "9. Participants bringing their own sets shall be solely responsible for them. The college will not be responsible for any loss or damage caused.",
      "10. Participants attempting any kind of malpractice shall be disqualified."
    ],
    ["Team size: 3 to 10", "Rounds: 1", "Duration: 8 to 10 minutes"]),
  event("Performing Arts", "IMPROV", "KISKI LEHER, KISKA SCENE?", "₹100 per team",
    `From a single thought, let a thousand stories flow,
Where every twist reveals a world to show
No one knows what comes next, so let the magic grow.`,
    [
      "1. A valid college ID is mandatory for all participants.",
      "2. Participants are expected to be at the venue 1 hour before the event.",
      "3. Each team must consist of exactly 4 members.",
      "4. There will be three rounds.",
      "5. The format and instructions for all three rounds will be explained on the event day.",
      "6. Any group using inappropriate or abusive language, profanities, or actions will be disqualified.",
      "7. If participants exceed the time limit, they will be disqualified.",
      "8. Participants attempting any kind of malpractice shall be disqualified."
    ],
    ["Team size: exactly 4", "Rounds: 3"]),

  event("Informals", "Treasure Hunt", "NEEL KHAZANA", "200 per team",
    `Dive into the depths where secrets lie beneath the waves. Follow the clues, unravel the
mysteries, and discover what the ocean swallowed. Only the fearless will uncover the lost
treasure.`,
    [
      "1. All participants must carry a valid ID card.",
      "2. Teams must arrive at least one hour before the event for registration and briefing.",
      "3. Each team must have four members, and they should always be with each other throughout the game.",
      "4. Participants must co-operate with the event organising committee all the time.",
      "5. Use of gadgets and help of outsiders is strictly prohibited unless allowed by the organizers.",
      "6. Participants must avoid risky behaviour and ensure not to cause any harm to themselves, others or any property",
      "7. Point deduction and even disqualification may occur for rule violation.",
      "8. Profanity, inappropriate behaviour or vandalism may lead to disqualification."
    ],
    ["Team size: 4"]),
  event("Informals", "Scavenger Hunt", "TIDE & SEEK", "150 per team",
    `Lost beneath the waves, waiting to be found. Follow the map, hunt the riches, and let the
greatest fortune win!`,
    [
      "1. All participants must carry a valid ID card",
      "2. Each team must consist of exactly 3 members.",
      "3. Teams must arrive at least one hour before the event for registration and briefing.",
      "4. Participants must not damage event property, props, or any part of the venue.",
      "5. Electronic gadgets, phones, or any external assistance is strictly prohibited unless allowed by the organizers.",
      "6. Teams have a 45-minute time limit to locate all items or complete the clues.",
      "7. Team members must stay together at all times; splitting up is not allowed.",
      "8. Participants must behave responsibly and refrain from foul language, misconduct, or any unsafe actions.",
      "9. Participants must not call out or disclose the locations of the items to others.",
      "10. Safety is paramount. Participants must ensure no harm comes to them, others, or the property.",
      "11. Judge’s decisions are final, including in cases of disputes, rule violations and timing issues."
    ],
    ["Team size: exactly 3", "Duration: 45 minutes"]),
  event("Informals", "Blame Game", "DHOKHA ON THE DOCKS", "80 per participant",
    `Where the ocean hides its darkest tales,
every suspect has a story to tell.
Point the fingers, reveal the lies.`,
    [
      "1. A valid ID card is mandatory.",
      "2. Participants are expected to be at Venue at least an hour before.",
      "3. The event's detailed guidelines and rules will be revealed on the day of the event.",
      "4. Each participant will be given the opportunity to make a pitch.",
      "5. Anyone who violates the guidelines will be disqualified.",
      "6. During the event no crude language, impolite gesture or language should be used",
      "7. Appropriate decorum must be observed."
    ]),
  event("Informals", "Fashion Show", "SEA OF SASS", "100 per particpant",
    `From deep sea shades to fashion waves,
Create the look that truly slays.
With every step, let your style shine,
The ocean's runway is yours to define!`,
    [
      "1. A valid ID card is mandatory.",
      "2. Participants are expected to be present an hour before the event.",
      "3. The participants can come in a team of 1-3 people. One being the model, followed by the makeup artist and designer.",
      "4. The ramp walk will only be done by the model.",
      "5. An audio track of the BGM that will be played during the ramp walk should be brought on a pen drive and also should be submitted in advance to the official e-mail ID. The duration of the track should be within the given time of the walk.",
      "6. Each participant gets 45-90 seconds in which they have to showcase their costume along with the BGM.",
      "7. Participants must dress according to the theme Oceanic Elegance.",
      "8. No obscene language or unethical practices must be used.",
      "9. Any form of vulgarity will lead to disqualification.",
      "10. Participants must arrange and bring their own props, as the organisers will not provide any.",
      "11. The judges will make the final decision; no further negotiations.",
      "12. Participants are requested to dress modestly and appropriately. Outfits with excessive exposure are not permitted."
    ],
    ["Team size: 1 to 3", "Duration: 45 to 90 seconds"]),
  event("Informals", "Murder Mystery", "GRAVE TIDE", "200 per team",
    `The ocean keeps its secrets, but every crime leaves a trace. Follow the clues,
question every suspect, and dive deep to reveal the truth.
Can you uncover the killer before the tides erase all evidence?`,
    [
      "1. A valid ID card is mandatory.",
      "2. Participants should be at the venue an hour before the event.",
      "3. Each team must have four participants",
      "4. Teams can collect clues only from designated areas; no tampering or hiding clues meant for others.",
      "5. Use of any external help is prohibited.",
      "6. Follow all the instructions given by the organizers. Failure to comply will lead to disqualification.",
      "7. Do not disclose clues or solutions to other teams."
    ],
    ["Team size: 4"]),
  event("Informals", "Makeup", "DOLL’D UP", "80 per participant",
    `Turn faces into oceans of imagination.
Blend beauty, colours, and creativity.
Let every stroke bring your inner doll to life.
Get DOLL'D UP and make waves beneath the sea!`,
    [
      "1. A valid ID card is mandatory.",
      "2. Participants can register individually.",
      "3. Participants are allowed to do makeup on themselves or any other model, as their preference.",
      "4. Teams can consist of a model and a makeup artist.",
      "5. Participants are expected to do makeup according to the theme.",
      "6. Each participant will be given 90 minutes.",
      "7. Exceeding the time limit is not allowed.",
      "8. Participants should bring their own makeup kit and tools. Organizers will not provide it.",
      "9. Participants must create an ocean-inspired makeup look.",
      "10. Use of obscene language, vulgarity, and unethical practices are prohibited.",
      "11. Judges' decisions are the final; no further negotiations.",
      "12. Participants failing to comply with the rules will be disqualified."
    ],
    ["Duration: 90 minutes"]),
  event("Informals", "Cynosure", "ELEMENTAL", "100 per participant",
    `A talent to show, a mind to impress,
Confidence and charm in every dress.
Two rounds await, the crown is in sight,
Step into the spotlight and shine bright!`,
    [
      "1. A valid ID card is mandatory.",
      "2. Each participant will compete individually.",
      "3. Participants must arrive 1 hour prior of the event.",
      "4. Final Day rounds: Talent showcase round and Personality based round.",
      "5. Participants are expected to send the BGM to an official email and also bring a copy on a pen drive.",
      "6.No vulgarity is allowed.",
      "7. Any props or pre-equipment must be pre-approved.",
      "8.No obscene language or unethical practice is allowed."
    ],
    ["Participants: individual", "Final Day rounds: talent showcase and personality based"]),
  event("Informals", "IPL Auction", "BID BY THE BAY", "100 per team",
    `Fortunes are at stake, and the ocean awaits its champions. Place your bids,
assemble your dream team, and dive into the ultimate battle of strategy!`,
    [
      "1. A valid ID card is mandatory for all participants.",
      "2. Teams must consist of 2–3 members, with each participant allowed in only one team.",
      "3. Each player will be auctioned only once.",
      "4. Bidding will follow the order announced by the organizers.",
      "5. Bids must be honest and fair. Cheating or unethical practices will lead to disqualification.",
      "6. Each team will have a fixed budget/points and must not exceed the allocated limit.",
      "7. All participants must maintain sportsmanship and professionalism.",
      "8. Obscene language, threats, or unfair tactics are strictly prohibited and will result in disqualification.",
      "9. The auctioneer's decision will be final.",
      "10. All disputes will be resolved by the organizers.",
      "11. Once finalized, a bid cannot be withdrawn."
    ],
    ["Team size: 2 to 3"]),

  event("Fine Arts", "Painting", "Rangdhara", "₹100",
    `Stir the depths, awaken the hues;
Let imagination flow in every view.
From the churning waves to treasures untold,
Create a masterpiece worth more than gold.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants must arrive at the venue 1 hour prior to the event.",
      "3. The artwork must align with the theme.",
      "4. Participants must bring their own painting materials (watercolours, poster colours,",
      "5. acrylics only).",
      "6. Canvas/paper will be provided by the organisers.",
      "7. Total duration: 2 hours.",
      "8. Oil pastels and colour pencils are not allowed; only mixed mediums within the permitted paint types may be used.",
      "9. Using devices for reference or external help is strictly prohibited.",
      "10. Unethical practices, misconduct, or foul language will lead to disqualification."
    ],
    ["Duration: 2 hours"]),
  event("Fine Arts", "Mehendi", "Kalkam", "₹80",
    `From the depths of chaos, beauty takes form. Let every curve flow like a wave, and
every pattern bloom into a masterpiece waiting to be discovered.`,
    [
      "1. A valid college ID card is compulsory for participation.",
      "2. Participants must report to the venue 1 hour before the event begins.",
      "3. Each participant will work on one model only.",
      "4. Only mehendi cones are allowed; no stencils, glitter, chemical pastes, or additional decorative items.",
      "5. The total duration of the competition is 1.5 hours.",
      "6. Designs must be neat, consistent, and fill the chosen area without smudges.",
      "7. The use of electronic devices, reference images, or external assistance during the event is strictly prohibited.",
      "8. Any form of misconduct or violation of rules will result in disqualification"
    ],
    ["Duration: 1.5 hours"]),
  event("Fine Arts", "DOODLE RELAY", "Chitra-Pravah", "₹80",
    `One stroke begins, another flows; where the next idea takes you, nobody knows! Pass
the pen, embrace the spree, and create a masterpiece collectively.`,
    [
      "1. A valid college ID is mandatory for both team members.",
      "2. Participants must reach the venue 1 hour prior to the event.",
      "3. Each team must consist of 2 members. -Communication is strictly non-verbal throughout the competition.",
      "4. Each participant will doodle for 3 minutes before passing the sheet; total 7 swaps per participant.",
      "5. The final artwork must reflect a continuous visual story based on the given theme.",
      "6. Teams must present their story briefly after completion.",
      "7. Only fine-line coloured pens and sketch pens are allowed; paints and crayons are prohibited.",
      "8. Any form of misconduct or external assistance will result in disqualification."
    ],
    ["Team size: 2", "Doodling: 3 minutes per turn; 7 swaps per participant"]),
  event("Fine Arts", "Crochet", "Weaving Tides", "₹80",
    `Like waves weaving through the endless sea, let every loop hold a possibility. Knot by
knot and thread by thread, let every creation be a tale beautifully spread.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants must arrive at the venue 1 hour prior to the event.",
      "3. Total duration is 2.5 hours.",
      "4. Using devices for reference or external help is strictly prohibited.",
      "5. Unethical practices, misconduct, or foul language will lead to disqualification.",
      "6. The crochet piece should be related to the theme.",
      "7. The judge’s decision will be final. No negotiations allowed."
    ],
    ["Duration: 2.5 hours"]),
  event("Fine Arts", "Origami", "Fold & Flow", "₹ 80 per participant",
    `Fold the paper, shape the sea. Let your imagination run free; with every crease, Let
wonders rise, and bring the ocean to life before your eyes!`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants must arrive at the venue 1 hour prior to the event.",
      "3. Total duration is 2 hours.",
      "4. Only origami paper will be provided. Participants must bring all other required materials.",
      "5. Using devices for reference or external help is strictly prohibited.",
      "6. Unethical practices, misconduct, or foul language will lead to disqualification.",
      "7. The judge's decision will be the final decision."
    ],
    ["Duration: 2 hours"]),
  event("Fine Arts", "Sketching", "Salila", "₹ 100 per participant",
    `From ocean depths to skies so blue, let every sketch tell something new. With lines and
strokes, let ideas soar; create a world never seen before!`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants must arrive at the venue 1 hour prior to the event.",
      "3. Total duration is 2 hours.",
      "4. Only paper will be provided. Participants must bring all other required materials.",
      "5. Using devices for reference or external help is strictly prohibited.",
      "6. Unethical practices, misconduct, or foul language will lead to disqualification."
    ],
    ["Duration: 2 hours"]),
  event("Fine Arts", "Tote Bag (Painting)", "Tidal Prints", "100 per participant",
    `A splash of colour, a wave of art,
Let the ocean inspire your heart.
Paint the tides, let your ideas roam,
And carry a little piece of the ocean home!`,
    [
      "1. A valid ID card is mandatory.",
      "2. Participants should be present at the venue an hour before the event.",
      "3. Tote bags will be provided to all participants.",
      "4. Participants must bring all other required materials.",
      "5. Time allotted: 90 minutes (1 hour 30 minutes).",
      "6. Unethical practices, misconduct, or foul language will lead to disqualification.",
      "7. Using devices for reference or external help is strictly prohibited.",
      "8. The judges' decision will be final."
    ],
    ["Event number: 7", "Duration: 90 minutes (1 hour 30 minutes)"]),
  event("Fine Arts", "Poster Making", "Inkfluence", "80 per participant",
    `Let the waves inspire, let your ideas flow,
Bring your imagination to life and let it show.
With colours and words, make your vision shine,
Create a poster that's truly one of a kind!`,
    [
      "1. A valid ID card is mandatory.",
      "2. Participants should be present at the venue an hour before the event.",
      "3. Paper will be provided to all participants.",
      "4. Participants must bring all other required materials.",
      "5. Time allotted: 2 hours.",
      "6. Unethical practices, misconduct, or foul language will lead to disqualification.",
      "7. Using devices for reference or external help is strictly prohibited.",
      "8. The judge’s decision will be final."
    ],
    ["Event number: 7", "Duration: 2 hours"]),

  event("Literary Arts", "Poetry", "Poetide", "80 per participant",
    `From the depths where silence flows,
A thousand untold verses arose.
Let every word ripple through the sea,
And let your poetry set emotions free.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Open to individual participants only; registration must be done before the deadline.",
      "3. Participants must write and recite an original poem based on the given theme.",
      "4. Time limit for recitation: 2–3 minutes.",
      "5. Allowed languages: English / Hindi (no offensive or explicit content).",
      "6. Clear recitation is required; expressions and approved props/music are allowed.",
      "7. Any form of plagiarism, misbehaviour, or rule violation leads to disqualification.",
      "8. Participants per team: 1",
      "9. Participants will be given 45 minutes to write an original poem based on the theme provided, followed by the recitation round",
      "10. Judges' decision will be the final decision"
    ],
    ["Participants per team: 1", "Writing time: 45 minutes", "Recitation: 2–3 minutes"]),
  event("Literary Arts", "Debate", "Clash of Currents", "100 per team",
    `Where mighty currents clash and collide,
Two tides of thought rise side by side.
With words as waves and logic as might,
Whose voice shall emerge above the tide?`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants must report one hour before the event.",
      "3. The debate will consist of two rounds.",
      "4. The debate topic will be given on the spot.",
      "5. Both teams will be allotted 1 minute each for their opening statement.",
      "6. Each team will be given 5 minutes for rebuttals.",
      "7. Both teams will be allotted 1 minute each for their closing statement.",
      "8. Arguments must stay relevant to the topic—no personal attacks or off-topic points.",
      "9. Abusive, offensive, or disrespectful language will lead to disqualification.",
      "10. Rebuttals and interruptions are allowed only at designated times.",
      "11. Judges' decisions will be the final decision",
      "11. Participants per team: 2"
    ],
    ["Rounds: 2", "Participants per team: 2"]),
  event("Literary Arts", "SPELL BEE", "Shell we spell?", "80 per participant",
    `Beneath the waves, a sea of words,
Where every letter holds its worth.
Navigate the depths, let your spelling flow,
And uncover the words that the tides bestow.`,
    [
      "1. A valid college ID is mandatory for participation.",
      "2. Participants must report one hour before the event.",
      "3. Participants must spell aloud clearly and confidently; unclear spelling may not be accepted.",
      "4. No prompting, whispering, or external help is allowed; any cheating leads to disqualification.",
      "5. Use of foul or disrespectful language will not be entertained",
      "6. Misbehaviour or repeated rule violations will result in removal from the event.",
      "7. Participants per team: 1",
      "8. Organisers' decision will be the final decision"
    ],
    ["Participants per team: 1"]),
  event("Literary Arts", "SPORTS", "SPORTS TRIVIA", "80 per participant",
    `Where champions rise like waves untamed,
And sporting legends leave their names.
Dive into the depths of records and might,
Who will ride the tide to victory tonight?`,
    [
      "1. A valid college ID is compulsory for all participants.",
      "2. Participants must report one hour before the event.",
      "3. Cheating, unfair means, or any unethical behaviour will result in immediate disqualification.",
      "4. Use of foul, abusive, or disrespectful language is strictly prohibited.",
      "5. Participants per team: 2",
      "6. Organisers' decision will be the final decision"
    ],
    ["Participants per team: 2"]),
  event("Literary Arts", "BOLLYWOOD", "BOLLYWOOD TRIVIA", "80 per participant",
    `Picture abhi baaki hai, mere dost,
Har dialogue aur scene mein chhupa hai ek raaz.
Ride the filmy tides from classics to today,
Aur jeet lo samundar-bhar ke taaj!`,
    [
      "1. A valid college ID is compulsory for all participants.",
      "2. Participants must report one hour before the event.",
      "3. Cheating, unfair means, or any unethical behaviour will result in immediate disqualification.",
      "4. Use of foul, abusive, or disrespectful language is strictly prohibited.",
      "5. Participants per team: 2"
    ],
    ["Event number: 5", "Participants per team: 2"]),
  event("Literary Arts", "BRAND", "BRAND TRIVIA", "80 per participant",
    `A sea of logos, a tide of clues.
Can you guess which brand to choose?`,
    [
      "1. A valid college ID is compulsory for all participants.",
      "2. Participants must report one hour before the event.",
      "3. Cheating, unfair means, or any unethical behaviour will result in immediate disqualification.",
      "4. Use of foul, abusive, or disrespectful language is strictly prohibited.",
      "5. Participants per team: 2"
    ],
    ["Event number: 5", "Participants per team: 2"]),
  event("Literary Arts", "STORY MARATHON", "Tales of Tide", "80 per participant",
    `Where our last sentence pauses at the shore,
Your ocean of imagination starts to roll.
Weave drifting fragments into living tides,
Until the reborn tale becomes whole.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Open to individual participants; report one hour before the event.",
      "3. Participants will start with a given story genre.",
      "4. The story must remain coherent, creative, and connected despite the genre change.",
      "5. No offensive, explicit, or disrespectful content is allowed.",
      "6. The time limit will be announced on the spot.",
      "7. Any form of plagiarism or misbehaviour will lead to disqualification.",
      "8. Participants per team: 2"
    ],
    ["Participants per team: 2", "Time limit: announced on the spot"]),
  event("Literary Arts", "JAM", "JAM", "100 per team",
    `Speak before the tide pulls you under,
Ride the current without a single pause.
Catch the surge, command the swirling waters,
Unscripted, raw swim against the laws.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Each participant gets 1 minute to speak on the given topic.",
      "3. Participants must speak without hesitation, repetition, deviation, or major grammatical errors.",
      "4. Valid buzzes earn the challenger +1 point; invalid buzzes result in -1 point.",
      "5. After a valid buzz, the challenger continues speaking for the remaining time.",
      "6. No abusive, offensive, or disrespectful language is not allowed.",
      "7. The participant with the highest score at the end wins.",
      "8. Participants per team: 1"
    ],
    ["Participants per team: 1", "Speaking time: 1 minute"]),

  event("Digital Events", "3d frame fiction", "kahani kishto mein", "100 per participant",
    `Three frames, a tale waiting to unfold.
A beginning, a break, a story retold.
Let fleeting moments become timeless gold.`,
    [
      "1. A valid college ID is mandatory.",
      "2. Participants must create an original story connecting all three frames.",
      "3. All three frames must be included in the story and should have a logical connection.",
      "4. The story must have a clear beginning, middle, and ending.",
      "5. Participants are free to use their imagination and interpret the frames creatively.",
      "6. The story must be completed and submitted within the given time limit.",
      "7. The story must be original: copying or using AI tools is not allowed.",
      "8. The story can be written in English, Hindi, or Marathi.",
      "9. The organising committee’s decision will be the final decision."
    ]),
  event("Digital Events", "Short film making", "The Final Cut", "180 per team",
    `The tide may fade, but stories stay.
Capture the moment that slips away.
Let your vision turn endings into a new day`,
    [
      "1. A valid college ID card is compulsory.",
      "2. The short film must be 8–10 minutes long and submitted before the given deadline. Late submissions will not be accepted.",
      "3. Submit the film in MKV or MOV format with a minimum resolution of 1080p.",
      "4. Films can be made in English, Hindi or Marathi.",
      "5. Theme: Open Theme – Participants are free to explore any genre or concept of their choice for their short film.",
      "6. The film must be original. Copying or using existing short films will lead to disqualification.",
      "7. After screening, the director or team must briefly explain the story, concept and creative process.",
      "8. Full cast and crew names with their roles must be mentioned in the end credits.",
      "9. The organising committee’s decision will be the final decision.",
      "10.The use of abusive language, vulgarity, or any form of inappropriate content is strictly prohibited."
    ],
    ["Duration: 8–10 minutes"]),
  event("Digital Events", "Photowalk", "Snaptide", "100 per person",
    `Walk through the world where new light is cast.
Catch fleeting wonders before they pass.
Let every frame make a moment last.`,
    [
      "1. A valid college ID card is compulsory.",
      "2. Participants must report to the venue one hour before the event.",
      "3. Participants must explore the assigned location and click photos based on the prompt given on the spot.",
      "4. Only 5 photographs must be captured within the given time of 90 minutes.",
      "5. Participants must select their photographs and submit the final entries through the Google Drive link provided by the Organising Committee within the deadline.",
      "6. Participants must return to the starting point within the given time.",
      "7. All photographs must be original and clicked during the event. Using old or downloaded photos is not allowed.",
      "8. Borders, logos, watermarks, and heavy editing are not allowed. Only basic adjustments like brightness, contrast and colour balance are permitted."
    ],
    ["Photographs: 5", "Duration: 90 minutes"]),
  event("Digital Events", "Product photography", "Pearlfect shots", "100 per person",
    `Where the world renews, let your vision ignite.
Transform the mundane into something bright.
Give every object a story, every frame alive`,
    [
      "1. A valid college ID card is compulsory.",
      "2. Participants will be provided with a product, background chart paper, and multiple props.",
      "3. Participants must select only one prop that best suits the given product.",
      "4. Personal props, ready-made setups, and templates are not allowed.",
      "5. All photographs must be taken using a phone or camera within the given time limit of 60 minutes.",
      "6. AI-generated images are strictly prohibited. All photos must be original.",
      "7. Only basic editing like brightness, colour and cropping is allowed. Heavy editing is not permitted.",
      "8. Final photographs must be submitted in JPEG or PNG format without watermarks, borders, stickers or logos."
    ],
    ["Props: select 1 provided prop", "Duration: 60 minutes"]),
  event("Digital Events", "Audio mixing", "Sonic Splash", "100 per person",
    `Where the waves meet, let every sound find its flow.
Layer the echoes, let the rhythm glow.
Turn the silence after the tide into a symphony that grows`,
    [
      "1. A valid college ID card is compulsory.",
      "2. Participants will be assigned two opposite emotions (e.g., Nostalgia vs Excitement).",
      "3. Participants must choose two songs that represent the assigned emotions.",
      "4. The two songs must have different tempos, tones, or vibes.",
      "5. The mashup must smoothly blend both songs and show a clear transition between the two emotions.",
      "6. The final mashup must be 1.5–3 minutes long.",
      "7. The mashup must be created by the participants. Ready-made mashups, AI-generated audio, or downloaded edits are not allowed.",
      "8. Submit the final audio in MP3 or WAV format. Any audio editing software can be used."
    ],
    ["Songs: 2", "Duration: 1.5–3 minutes"]),
  event("Digital Events", "Meme making", "Meme-orable", "120 per participant",
    `Let the waves crash and the tides go high,
Bring your funniest thoughts and let creativity fly.
Turn the chaos into laughter as the moments pass by!`,
    [
      "1. A valid college ID card is mandatory.",
      "2. Per Team- 1 participant",
      "3. A situation or theme will be provided on the spot.",
      "4. First Round- Participants must create memes using existing meme templates, with original captions and copy..",
      "5. The second round will be held in college for qualifying participants where they will be instructed for that round.",
      "6. ⁠Plagiarised or reused memes are strictly prohibited and will lead to disqualification.",
      "7. Use of AI for generating templates or captions is strictly prohibited."
    ],
    ["Participants per team: 1", "Rounds: 2"]),
  event("Digital Events", "Reel making", "Reelvolution", "80 per participant",
    `Some stories whisper, some move like the sea,
Some wait for a lens to set them free.
Capture life's moments, just as they should be!`,
    [
      "1. A valid college ID card is mandatory for participation.",
      "2. The reel must be 30 to 90 seconds long.",
      "3. The content must showcase real experiences and emotions related to the given theme.",
      "4. All footage must be original and self-shot. Pre-existing reels, stock clips, templates or AI-generated content are strictly prohibited.",
      "5. Reels must be submitted in MP4 format (1080 × 1920, vertical) through the provided platform.",
      "6. Participants may use any editing software and include music, text, voiceovers, subtitles, transitions and effects.",
      "7. The reel must be creative, relevant to the theme and free from vulgar, abusive or offensive content.",
      "8. Late submissions will not be accepted. The judges’ decision will be final and binding."
    ],
    ["Duration: 30 to 90 seconds", "Format: MP4 (1080 × 1920, vertical)"]),
  event("Digital Events", "Logo rebranding", "Brandstroming", "100 per participant",
    `Every brand has a story to tell,
Give it a new identity that wears it well.
Redesign, recreate and make it excel!`,
    [
      "1. A valid college ID card is mandatory.",
      "2. Participants will be provided with a brand and must rebrand it according to the given brief.",
      "3. Participants must create a new brand identity, including a redesigned logo.",
      "4. The rebranded logo must be original and created by the participant during the event.",
      "5. Participants may use design software of their choice to create their work.",
      "6. The final design must clearly represent the brand while showing creativity and a fresh visual identity.",
      "7. Use of pre-designed logos, copied designs, or AI-generated content is strictly prohibited and will lead to disqualification.",
      "8. The final work must be submitted within the given time limit through the provided Google Drive link."
    ]),

  event("Sports and Gaming", "CRICKET", "The Tidal Clash", "250₹ Per Team",
    `As Pralaya recedes, warriors rise from the depths for an ultimate clash where every run turns the tide.`,
    [
      "MATCH FORMAT",
      "• The tournament will be played in the Box Cricket format.",
      "• Each team must include at least 1 girl players.",
      "• Each innings consists of 4 (four) overs per side.",
      "• The first over of each innings must be bowled by a girl player.",
      "• The bowler's leg must remain stationary while delivering the ball and stay inside the marked bowling box; dragging, stepping, or crossing outside the box is not permitted.",
      "• Hitting a six is not allowed; the batsman will be given out on the spot.",
      "• No bowler may bowl more than 1 over per innings.",
      "• Each wide or no-ball counts as 1 extra run, and the delivery must be re-bowled.",
      "• In case of a tie, the match will be decided by a Super Over.",
      "• The opening batsman on strike at the start of the innings must be a girl player."
    ],
    ["Date: 20th Dec,2026", "Duration: 6 hours"]),
  event("Sports and Gaming", "TUG OF WAR", "Battle of the Abyss", "250₹ Per Team",
    `Beneath the depths of Pralaya, opposing forces clash in a battle of strength and unity.
Only those who withstand the tides of chaos will rise beyond the end and claim victory.`,
    [
      "FORMAT",
      "• Minimum 1 girl compulsory in the team lineup.",
      "• No jerking or sudden movements allowed during the game.",
      "• The anchor cannot tie the rope to themselves.",
      "• All players on the same side of the rope must stand behind one another in a straight line.",
      "• Each game will consist of 3 rounds. The team that wins 2 out of 3 rounds wins the match.",
      "• The event follows a knockout format.",
      "• The center marker must be pulled past the designated line for a team to win the round.",
      "• Each team must have an equal number of players.",
      "• The umpire's decision is final."
    ],
    ["Date: 20th Dec,2026", "Duration: 4 hours"]),
  event("Sports and Gaming", "FUTSAL", "Surge of the Seven Seas", "200₹ Per Team",
    `Across Pralaya’s tides, warriors race with speed and teamwork,
conquering the currents to rise beyond the end.`,
    [
      "FORMAT",
      "• Single-elimination knockout; losing team is eliminated.",
      "• Each team has 3 players and 1 substitute.",
      "• Matches consist of two 7-minute halves.",
      "• Standard futsal rules apply, with no offside.",
      "• Kick-ins replace throw-ins.",
      "• Rolling substitutions are allowed during stoppages.",
      "• The team scoring more goals wins.",
      "• Draws are decided by extra time and penalty shootouts.",
      "• Yellow cards result in a 2-minute suspension; red cards mean ejection.",
      "• Red-carded players cannot be replaced and miss the next match."
    ],
    ["Date: 13th Dec,2026", "Duration: 5 hours", "Team size: 3 players and 1 substitute"]),
  event("Sports and Gaming", "BADMINTON", "Tempest of the Tides", "100₹ Per Team",
    `Amid Pralaya’s stormy tides, warriors clash with precision and
agility. Only those who rise above the tempest will conquer the waves and claim victory.`,
    [
      "FORMAT",
      "• It is a mixed doubles game.",
      "• Professional badminton rules will be followed.",
      "• Players must bring their own rackets.",
      "• First to 11 points win.",
      "• A serve must be hit below the waist level, and both feet of the server must remain in contact with the ground during service.",
      "• If the shuttlecock hits the net during a serve and lands in the correct service court, the serve is valid and play continues.",
      "• The referee’s decision will be final."
    ],
    ["Date: 13th Dec,2026", "Duration: 4 hours", "Format: mixed doubles"]),
  event("Sports and Gaming", "Half Court Basketball", "BEYOND THE RIM", "150₹ Per Team",
    `Every dribble sparks a new beginning, every shot defies the end. Rise
above the chaos, conquer the court, and create your legacy!`,
    [
      "FORMAT",
      "• Single-basket half-court matches.",
      "• Match duration is 10 minutes or first to 11 points.",
      "• A 2-point lead is required at 10–10.",
      "• Baskets inside the 3-point line score 1 point.",
      "• Baskets beyond the 3-point line score 2 points.",
      "• First possession is decided by a coin toss.",
      "• The ball must be cleared beyond the 3-point line after possession changes.",
      "• The ball must be checked before restarting after stoppages.",
      "• Travelling, double dribbling and carrying are not allowed.",
      "• Kicking the ball and aggressive physical contact are prohibited.",
      "• Referee decisions on timing and scoring are final."
    ],
    ["Match duration: 10 minutes or first to 11 points"]),
  event("Sports and Gaming", "FIFA", "Oceanic Dominion", "100₹",
    `The flood has reshaped civilisation, turning FIFA into a battle for
oceanic dominance.Only the finest captains, with sharp tactics and teamwork, can lead
their nations to glory and rule the new era.`,
    [
      "FORMAT",
      "• FIFA will be played in a 1vl multiplayer game mode.",
      "• Default controller settings must be used; no customisation or custom player selection is allowed.",
      "• Matches will follow a knockout format.",
      "• Each match will last 10 minutes (5 minutes per half), except finals, which will be 15 minutes (7.5 minutes per half).",
      "• If the match is tied, a penalty shootout will decide the winner.",
      "• The organisers' decision will be final."
    ],
    ["Stage: Elims", "Duration: 4 hours"]),
  event("Sports and Gaming", "BGMI", "Voyage Through the Drowned Realm", "250₹ Per Team",
    `After Pralaya, the world lies submerged, and survivors battle for
resources, territory, and survival across scattered islands. Only the strongest will survive
and claim the new world.`,
    [
      "FORMAT",
      "• Squad size: 4 registered players. A substitute may be listed only if announced in the event rules before registration closes.",
      "• Scoring: add placement points and elimination points using one scoring table published before the event.",
      "• Winner: squad with the highest combined points across all matches.",
      "• Tie-break: publish a tie-break order in advance, such as better placement points, then higher total eliminations."
    ],
    ["Stage: Elims", "Duration: 3 hours", "Squad size: 4 registered players"]),
  event("Sports and Gaming", "MORTAL KOMBAT", "Wrath of the Leviathan", "100₹",
    `Ancient sea titans rise from the depths, challenging warriors in a
fierce battle of strength and skill. Only one champion can survive Pralay and conquer the
abyss.`,
    [
      "FORMAT",
      "• Format: 1v1 single elimination.",
      "• Use the same game edition, update, match timer, rounds, and other settings throughout.",
      "• Players may select characters unless the organiser announces a fair character restriction before registration closes.",
      "• A match can be best-of-three games/sets; define the exact format before the first match.",
      "• No controller tampering, intentional disconnection, harassment or abusive behaviour."
    ],
    ["Stage: Elims", "Duration: 3hours", "Format: 1v1"]),
  event("Sports and Gaming", "CLASH ROYALE", "Kingdoms of Chaos", "100₹",
    `As Pralay reshapes the world, kingdoms battle for survival through
cards, towers, and strategy. Outsmart your rivals, conquer the arena, and claim victory!`,
    [
      "FORMAT",
      "• 1v1 individual single-elimination knockout tournament.",
      "• Individual registration is compulsory.",
      "• Matches will be played in Friendly Battle mode, best of three.",
      "• Standard card levels and registered accounts must be used.",
      "• Cheats, hacks and unfair assistance are prohibited.",
      "• Late arrivals may forfeit; organiser’s decisions are final."
    ],
    ["Stage: ELIMS", "Duration: 3 hrs", "Format: 1v1 individual"])
];
