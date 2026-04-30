// Fantasy Journal — sample data
const TODAY = { y: 2026, m: 3, d: 24 }; // April 24 2026
const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const ENTRIES = {
  "2026-04-24": {
    title: "The night the moon held its breath",
    excerpt: "Today I walked along the ridge before sunrise. The wind smelled like cold iron and pine smoke…",
    body: [
      { type: "lead", text: "Today I walked along the ridge before sunrise. The wind smelled like cold iron and pine smoke, and somewhere beneath the valley a single lantern was still burning — small, stubborn, alive." },
      { type: "p", text: "I thought about the year ahead, about all the things I have not yet said aloud. I have been carrying them like stones in a coat pocket; today I left one on the cairn." },
      { type: "image", scene: "forest" },
      { type: "h", text: "Three things I noticed —" },
      { type: "list", items: [
        "The first frost on the grass, brittle and silver.",
        "A heron, motionless, like punctuation in the river.",
        "The way Ember's ears flicked when the bell rang.",
      ]},
      { type: "p", text: "Tomorrow I will rise early and try again. The road is long but the moon is patient." },
    ],
    tags: ["dreams", "ritual"], mood: "Quiet", spell: "Reflect",
    weather: "◐", time: "06:42", words: 312, voice: 42, scene: "mountain",
  },
  "2026-04-23": {
    title: "Lantern by the river",
    excerpt: "A small light in a wide dark — that's all I needed today.",
    body: [
      { type: "lead", text: "A small light in a wide dark — that's all I needed today." },
      { type: "p", text: "Walked the river path until my hands stopped shaking. There was a lantern someone had hung from the old footbridge, and it was enough." },
    ],
    tags: ["grief", "ritual"], mood: "Tender", spell: "Reflect",
    weather: "☾", time: "21:14", words: 184, scene: "valley",
  },
  "2026-04-22": {
    title: "The map I drew in my sleep",
    excerpt: "Woke up with a place I've never been etched into my eyelids.",
    body: [
      { type: "lead", text: "Woke up with a place I've never been etched into my eyelids." },
      { type: "p", text: "Three islands. A green-gold sea. A name I couldn't quite say. I drew it before it left me." },
    ],
    tags: ["dreams"], mood: "Curious", spell: "Dream",
    weather: "✶", time: "07:08", words: 256, scene: "road",
  },
  "2026-04-19": { title: "Morning fog, slow tea", excerpt: "Some days the only spell is to sit still.", body: [
    { type: "lead", text: "Some days the only spell is to sit still." },
    { type: "p", text: "Tea, fog, the sound of the kettle. I stayed in my chair until the windows turned gold." },
  ], tags: ["ritual"], mood: "Still", spell: "Reflect", weather: "☁", time: "08:30", words: 142, scene: "forest" },
  "2026-04-18": { title: "Letter I almost sent", excerpt: "I wrote it twice and then folded it into the drawer.", body: [
    { type: "lead", text: "I wrote it twice and then folded it into the drawer." },
    { type: "p", text: "Tomorrow I might. Or I might not. Either way, the writing was the thing." },
  ], tags: ["people"], mood: "Heavy", spell: "Reflect", weather: "◑", time: "23:01", words: 220, scene: "valley" },
  "2026-04-16": { title: "Sketches for the next trip", excerpt: "Cape, ferry, the small inn with the green door.", body: [
    { type: "lead", text: "Cape, ferry, the small inn with the green door." },
    { type: "p", text: "Plans are a kind of love letter to your future self." },
  ], tags: ["travel", "ideas"], mood: "Bright", spell: "Plan", weather: "☀", time: "16:45", words: 305, scene: "valley" },
  "2026-04-15": { title: "A dream of small bells", excerpt: "Bells in every doorway, every door slightly open.", body: [
    { type: "lead", text: "Bells in every doorway, every door slightly open." },
  ], tags: ["dreams"], mood: "Soft", spell: "Dream", weather: "✶", time: "06:55", words: 98, scene: "forest" },
  "2026-04-13": { title: "Coffee with M", excerpt: "She told me about her mother. I listened.", body: [
    { type: "lead", text: "She told me about her mother. I listened." },
  ], tags: ["people"], mood: "Warm", spell: "Reflect", weather: "☀", time: "10:20", words: 167, scene: "mountain" },
  "2026-04-11": { title: "Reading by candle", excerpt: "Power out for an hour. The best hour of the week.", body: [
    { type: "lead", text: "Power out for an hour. The best hour of the week." },
  ], tags: ["ritual", "ideas"], mood: "Calm", spell: "Reflect", weather: "☁", time: "20:40", words: 130, scene: "valley" },
  "2026-04-10": { title: "Ridge walk", excerpt: "Wind, juniper, the sound of nothing in particular.", body: [
    { type: "lead", text: "Wind, juniper, the sound of nothing in particular." },
  ], tags: ["travel"], mood: "Quiet", spell: "Reflect", weather: "◐", time: "07:00", words: 188, scene: "mountain" },
  "2026-04-09": { title: "First morning of the year I felt it", excerpt: "Spring, finally — like a held door opening.", body: [
    { type: "lead", text: "Spring, finally — like a held door opening." },
  ], tags: ["ritual"], mood: "Bright", spell: "Reflect", weather: "☀", time: "07:32", words: 210, scene: "valley" },
};

const SPELLS = [
  { id: "reflect", name: "Reflect", icon: "◐", sub: "Look back on the day", color: "lilac",
    desc: "End-of-day prompts to digest what happened.",
    prompts: ["What weight did you put down today?", "What surprised you?", "What will you carry into tomorrow?"] },
  { id: "dream", name: "Dream", icon: "☾", sub: "Capture before it fades", color: "moon",
    desc: "Catch dreams before morning erases them.",
    prompts: ["What place did you visit?", "Who appeared?", "What did it feel like?"] },
  { id: "plan", name: "Plan", icon: "△", sub: "Sketch tomorrow's path", color: "rose",
    desc: "Lay tomorrow out gently.",
    prompts: ["What is the one thing?", "What can wait?", "What is the gift to yourself?"] },
  { id: "gratitude", name: "Gratitude", icon: "✶", sub: "Three small graces", color: "amber",
    desc: "List three small things that went right.",
    prompts: ["A small grace this morning.", "A small grace at noon.", "A small grace this evening."] },
  { id: "shadow", name: "Shadow", icon: "◌", sub: "Sit with what's hard", color: "teal",
    desc: "Look at the difficult thing without flinching.",
    prompts: ["Name it.", "Where does it live in the body?", "What does it want?"] },
  { id: "letter", name: "Letter", icon: "✉", sub: "To someone, or yourself", color: "rose",
    desc: "Unsent letters as a way of being heard.",
    prompts: ["Dear ___, I wanted to tell you…"] },
];

const MILESTONES = [
  { id: "start", name: "First Light", icon: "✦", target: 1, current: 1, done: true, lore: "You opened the book." },
  { id: "week", name: "Seven Nights", icon: "☾", target: 7, current: 7, done: true, lore: "A full week of words." },
  { id: "fortnight", name: "Fortnight", icon: "◐", target: 14, current: 14, done: true, lore: "Two cycles of the moon." },
  { id: "month", name: "Moon's Round", icon: "○", target: 30, current: 14, done: false, lore: "A full lunar cycle of devotion." },
  { id: "season", name: "Solstice", icon: "△", target: 90, current: 14, done: false, lore: "A season of stories." },
  { id: "year", name: "Star Crown", icon: "✷", target: 365, current: 14, done: false, lore: "A year of nights kept." },
];

const TAGS = [
  { name: "dreams", count: 12, color: P.lilac },
  { name: "ritual", count: 8, color: P.moon },
  { name: "travel", count: 5, color: P.amber },
  { name: "people", count: 14, color: P.rose },
  { name: "ideas", count: 9, color: P.teal },
  { name: "grief", count: 3, color: P.lilacDim },
];

const dateKey = (y, m, d) => `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
const dayName = (y, m, d) => ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(y, m, d).getDay()];
const dayShort = (y, m, d) => ["S","M","T","W","T","F","S"][new Date(y, m, d).getDay()];

Object.assign(window, { TODAY, MONTH_NAMES, ENTRIES, SPELLS, MILESTONES, TAGS, dateKey, dayName, dayShort });
