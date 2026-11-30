// AI Masterclass – Level 2 (SkilliZee Pro): all text for the scrolling deck lives here.
// Source: AI_Masterclass_Day_Level2.pptx, revised with senior feedback (Nov 2026):
//   • SkilliZee Pro branding on every page
//   • startup terms explained with simple examples
//   • ONE consistent example all the way through: SipBuddy (a smart water bottle)
//   • no Claude; a realistic, small toolkit; no AI prompts for every step
//   • think first, organise it in tables yourself; AI is an enabler, not a substitute
//
// Images live in /public/media/masterclass. The logo is in /public/media/brand.

export type Video = {
  title: string;
  youtubeId: string | null;
  start?: number;
  end?: number;
};

export const M = "/media/masterclass";
export const LOGO = "/media/brand/skillizee_pro_logo.webp"; // with tagline
export const LOGO_MARK = "/media/brand/skillizee_pro_mark.webp"; // without tagline

/** The one example used on every page. */
export const EXAMPLE = {
  name: "SipBuddy",
  what: "a smart water bottle that glows and beeps every 45 minutes if you haven't had a sip",
  user: "Riya, 13, Class 8",
};

export const deck = {
  meta: {
    brand: "SkilliZee Pro",
    product: "AI Masterclass",
    footer: "SkilliZee Pro · Ideathon Level 2",
  },

  // Sections in scroll order. `id` is the URL hash and nav target.
  nav: [
    { id: "start", label: "Start" },
    { id: "agenda", label: "Agenda" },
    { id: "example", label: "Our Example" },
    { id: "terms", label: "Startup Words" },
    { id: "think", label: "Think" },
    { id: "problem-card", label: "Problem Card" },
    { id: "build-3d", label: "Build · 3D" },
    { id: "build-circuit", label: "Build · Circuit" },
    { id: "brand", label: "Brand" },
    { id: "money", label: "Money Maths" },
    { id: "pitch", label: "Pitch" },
    { id: "toolkit", label: "Your Toolkit" },
    { id: "responsible-ai", label: "Responsible AI" },
    { id: "exit", label: "Exit Ticket" },
  ],

  hero: {
    eyebrow: "Ideathon  ·  Level 2  ·  2-hour masterclass",
    title: ["AI", "Masterclass"],
    words: ["Think.", "Build.", "Brand.", "Pitch."],
    tagline: "Think first. Then let AI help.",
    cta: "Start the masterclass",
    notes:
      "Welcome teams. Today you leave with a real product pack, not just notes. We will follow ONE example all day (SipBuddy) so every word and tool connects. AI is an enabler, never a substitute for your own thinking.",
  },

  agenda: {
    eyebrow: "Agenda",
    title: "Your day in five blocks",
    lead: "Every block ends in something you can show.",
    // Minutes come from each block's own slide (Think 20 + 10, Build 20 + 25, Brand 20).
    // Hook, Pitch and Wrap are set so the day adds up to 120 minutes — edit freely.
    blocks: [
      { key: "hook", label: "Hook", minutes: 5, output: "Meet SipBuddy; teams pick one problem", target: "example" },
      { key: "think", label: "Think", minutes: 30, output: "Problem Card (in a table)", target: "think" },
      { key: "build", label: "Build", minutes: 45, output: "3D model, circuit, parts table", target: "build-3d" },
      { key: "brand", label: "Brand", minutes: 20, output: "Brand Kit", target: "brand" },
      { key: "pitch", label: "Pitch", minutes: 15, output: "6-slide plan + 60-sec pitch", target: "money" },
      { key: "wrap", label: "Wrap", minutes: 5, output: "Exit ticket", target: "exit" },
    ],
    notes: "Point to the outputs: every block ends in something students can show. Keep time strictly.",
  },

  example: {
    eyebrow: "One example, all day",
    title: "Meet SipBuddy",
    story: [
      { k: "The person", v: "Riya, 13, Class 8. She gets headaches by the afternoon." },
      { k: "The problem", v: "She forgets to drink water during back-to-back classes, and phones aren't allowed in class." },
      { k: "Our idea", v: "SipBuddy: a smart water bottle that glows and beeps every 45 minutes if you haven't had a sip." },
    ],
    follow: "We'll build SipBuddy together in every block, then you do the same for your own idea.",
    journey: ["Startup words", "Think", "Problem Card", "3D model", "Circuit", "Brand", "Money", "Pitch"],
    image: { src: `${M}/build3d_front.webp`, label: "SipBuddy concept render" },
    notes:
      "Introduce SipBuddy as the class example. Every later slide uses it, so students can connect terms, tools and the pitch. Their own team idea follows the same steps.",
  },

  terms: {
    eyebrow: "Startup words, made simple",
    title: "Talk like a founder",
    lead: "Each word with a simple meaning, and what it means for SipBuddy.",
    list: [
      { term: "Problem", means: "Something that hurts or annoys real people.", eg: "Students forget to drink water at school and get headaches." },
      { term: "User", means: "The person who uses the product.", eg: "Riya, who carries SipBuddy to class." },
      { term: "Customer", means: "The person who pays. Not always the user!", eg: "Riya's parents, or a school buying for a whole class." },
      { term: "Target audience", means: "The exact group you build for.", eg: "Students aged 10–15 in day schools, and their parents." },
      { term: "Market size", means: "Everyone who could buy → those you can reach → year-one buyers.", eg: "All school kids in our city → 20 schools near us → 500 bottles in year one." },
      { term: "Solution", means: "Your idea that fixes the root cause.", eg: "A bottle that reminds you to sip every 45 minutes." },
      { term: "Prototype", means: "A rough model to test the idea.", eg: "A normal bottle with an LED and a buzzer taped on." },
      { term: "MVP", full: "Minimum Viable Product", means: "The simplest version real customers can use and give feedback on.", eg: "A clip-on ring that blinks every 45 minutes. No app yet." },
      { term: "USP", full: "Unique Selling Point", means: "What makes you different from others.", eg: "Reminds you without a phone, so it works in class." },
      { term: "Cost & selling price", means: "What it costs you to make vs what you charge.", eg: "Costs ₹450 to make, sells for ₹750." },
      { term: "Margin & break-even", means: "Your share of each sale; the sales needed to cover fixed costs.", eg: "40% margin; 100 bottles to break even." },
      { term: "Pitch", means: "A short story that makes people believe in your idea.", eg: "3 minutes, 6 slides, one clear ask." },
    ],
    notes:
      "Go through the words with SipBuddy. Ask: who is the user and who is the customer for YOUR idea? Every team must be able to say their MVP in one line.",
  },

  think: {
    eyebrow: "Block 1  ·  20 minutes  ·  no AI in this block",
    title: "Think: problem before product",
    concepts: [
      { title: "5 Whys", desc: "Keep asking why to reach the root cause." },
      { title: "Persona", desc: "One real user, one real place." },
      { title: "Validate", desc: "Talk to 3 real people." },
      { title: "Size it", desc: "Everyone → reachable → year-one buyers." },
    ],
    whysTitle: "SipBuddy's 5 Whys",
    start: "Riya gets headaches in the afternoon.",
    whys: [
      { q: "Why?", a: "She is dehydrated." },
      { q: "Why?", a: "She drinks very little water during the school day." },
      { q: "Why?", a: "She forgets to drink." },
      { q: "Why?", a: "Classes are back to back and she is busy." },
      { q: "Why?", a: "Nothing reminds her in class, and phones aren't allowed." },
    ],
    root: "Root cause: no reminder during back-to-back classes.",
    independent: "Do this on paper as a team. Your own thinking first; no AI.",
    image: { src: `${M}/think_interview.webp`, label: "Students interviewing a real user" },
    notes:
      "Run the 5 Whys live with SipBuddy, then let teams do their own on paper. No AI tools in this block. Reject any Who box that says everyone or society.",
  },

  problemCard: {
    eyebrow: "Block 1  ·  10 minutes",
    title: "Activity: fill the Problem Card",
    lead: "Organise it in a table, yourselves. A measurable success number is a must.",
    fields: [
      { q: "Who has the problem?", hint: "Name, age, place", example: "Riya, 13, Class 8, Jaipur, and her classmates" },
      { q: "What is the problem?", hint: "One sentence", example: "Students forget to drink water at school and get headaches" },
      { q: "Why does it happen?", hint: "Root cause from 5 Whys", example: "No reminder during back-to-back classes" },
      { q: "How do we know?", hint: "3 real people we will ask", example: "Riya, her class teacher and the school nurse" },
      { q: "Success looks like", hint: "A number", example: "Daily water intake up by 25% in 4 weeks" },
    ],
    notes: "Show the SipBuddy card first, then switch to 'Your team' and fill one live. A measurable success number is mandatory.",
  },

  build3d: {
    eyebrow: "Block 2A  ·  20 minutes  ·  demo with SipBuddy",
    title: "Build: model SipBuddy in 3D",
    tableTitle: "Our Tinkercad plan (written before we start)",
    steps: [
      { part: "Body", shape: "Cylinder", size: "7 cm wide × 22 cm tall" },
      { part: "Cap", shape: "Cylinder", size: "7.4 cm wide × 3 cm, on top" },
      { part: "Reminder ring", shape: "Torus", size: "Around the neck, under the cap" },
      { part: "Hollow inside", shape: "Cylinder set to 'Hole'", size: "6.4 cm wide, 21 cm tall" },
      { part: "Finish", shape: "Group + colour", size: "Screenshot front, side, top" },
    ],
    credit: "Made with Meshy? Add: “3D model generated with Meshy (CC BY 4.0)”",
    tip: "Tinkercad is what you'll use. Meshy (image-to-3D) is a teacher demo. Always say 'concept render'.",
    angles: [
      { src: `${M}/build3d_front.webp`, label: "Front" },
      { src: `${M}/build3d_side.webp`, label: "Side" },
      { src: `${M}/build3d_top.webp`, label: "Top" },
    ],
    notes:
      "Model SipBuddy live in Tinkercad from the table: plan first, then build. Meshy is a teacher demo only; free-plan outputs need the CC BY credit line.",
  },

  circuit: {
    eyebrow: "Block 2B  ·  25 minutes  ·  demo with SipBuddy",
    title: "Build: SipBuddy's circuit",
    diagram: [
      { key: "sensor", label: "Sensor", eg: "Tilt sensor: did she sip?" },
      { key: "brain", label: "Brain", eg: "Arduino Uno + 45-min timer" },
      { key: "output", label: "Output", eg: "LED ring + buzzer" },
    ],
    power: "Power: 9 V battery",
    partsTitle: "Parts table: fill it yourselves, no AI",
    parts: [
      { part: "Arduino Uno (clone)", qty: 1, price: 550, why: "The brain: runs the 45-min timer" },
      { part: "Tilt sensor switch", qty: 1, price: 30, why: "Knows when the bottle is tipped to sip" },
      { part: "LED", qty: 2, price: 10, why: "Glows as the reminder" },
      { part: "Buzzer", qty: 1, price: 25, why: "Soft beep" },
      { part: "220 Ω resistor", qty: 2, price: 5, why: "Protects the LEDs" },
      { part: "Jumper wires", qty: 10, price: 40, why: "Connections" },
      { part: "9 V battery + clip", qty: 1, price: 60, why: "Power" },
    ],
    priceNote: "Approx. prices; check your local shop. The real product uses a tiny chip, so it costs ₹450 to make.",
    workflow: [
      "Draw the block diagram on paper",
      "Fill the parts table yourselves",
      "Build it in Tinkercad Circuits or Wokwi",
      "Simulate and test",
      "Check voltage and pins in the datasheet",
      "Total the parts list",
    ],
    safety: "Teacher checks every circuit before real power · No mains voltage · Don't mix 3.3 V and 5 V",
    notes:
      "Build SipBuddy's circuit live in Tinkercad Circuits. Teams fill the parts table themselves; AI is optional, and only with the teacher, for debugging code. Teacher checks every circuit before real power.",
  },

  brand: {
    eyebrow: "Block 3  ·  20 minutes",
    title: "Brand: be remembered",
    sayLabel: "Say it clearly",
    template: "For [user] who [problem], [name] is a [category] that [benefit]. Unlike [alternative], we [difference].",
    // SipBuddy filled in, in the same order as the template blanks.
    filled: [
      "school students",
      "forget to drink water in class",
      "SipBuddy",
      "smart water bottle",
      "reminds you to sip every 45 minutes",
      "a phone alarm",
      "work in class without a phone",
    ],
    rules: [
      "Short, easy-to-spell name",
      "Check its meaning in Hindi and English",
      "One logo, two colours, one font",
    ],
    aida: [
      { k: "A", w: "Attention" },
      { k: "I", w: "Interest" },
      { k: "D", w: "Desire" },
      { k: "A", w: "Action" },
    ],
    kit: [
      { item: "Name + tagline", tool: "SipBuddy · “Sip on time, feel fine.” (your own words)" },
      { item: "Logo", tool: "Canva" },
      { item: "Palette", tool: "Coolors: aqua + coral" },
      { item: "Positioning statement", tool: "On one slide" },
    ],
    image: { src: `${M}/brand_kit.webp`, label: "Example Brand Kit board" },
    notes:
      "The name, tagline and positioning come from the team, not AI. Use Canva and Coolors only to design them. Teams swap Brand Kits and give one compliment and one improvement.",
  },

  money: {
    eyebrow: "Block 4  ·  Business principles",
    title: "Pitch: SipBuddy's money maths",
    margin: { formula: "Margin = (price − cost) ÷ price", cost: 450, price: 750 },
    breakEven: { formula: "Break-even = fixed cost ÷ profit per unit", fixed: 30000, profit: 300 },
    fixedNote: "Fixed cost ₹30,000 = bottle mould + tools",
    readyLabel: "Be ready to answer (SipBuddy's answers)",
    questions: [
      { q: "Who pays?", a: "Parents or the school. The user (Riya) is not the customer." },
      { q: "First 20 customers?", a: "Parents in our class group, plus 2 school canteens." },
      { q: "Impact number (SDG 3)?", a: "Daily water intake up by 25%." },
      { q: "Top 2 risks?", a: "Kids ignore the beep → a gentle glow first. Bottle breaks → strong plastic." },
    ],
    notes:
      "Work SipBuddy's numbers on the board, then let teams do their own with the sliders. Distinguish user from customer.",
  },

  pitch: {
    eyebrow: "Block 4  ·  Structure",
    title: "Pitch: 3 minutes, 6 slides",
    slides: [
      { n: 1, title: "Hook + problem", sec: 30, eg: "“Who had a headache today?” Riya's story." },
      { n: 2, title: "Solution + demo", sec: 45, eg: "Meet SipBuddy. Watch it glow and beep." },
      { n: 3, title: "How it works + cost", sec: 30, eg: "Tilt sensor + timer + LED. ₹450 to make." },
      { n: 4, title: "Brand + market", sec: 30, eg: "Students 10–15; 20 schools near us." },
      { n: 5, title: "Business + impact", sec: 30, eg: "₹750 price, 40% margin, +25% water intake." },
      { n: 6, title: "Ask + next 30 days", sec: 15, eg: "₹5,000 to make 10 MVPs and test in 2 classes." },
    ],
    sixtyLabel: "The 60-second pitch",
    sixty: ["Problem", "Who", "Solution", "Proof", "Impact", "Ask"],
    image: { src: `${M}/pitch_stage.webp`, label: "Team pitching to judges" },
    notes: "Plan the 6 slides in a table first, in your own words. Rehearse in pairs: one presents, one plays the judge. No AI needed.",
  },

  toolkit: {
    eyebrow: "Realistic tools",
    title: "Your toolkit: just 4 tools today",
    lead: "Think first, make it yourself, then let a tool help. These are the ones you'll actually use:",
    today: [
      { name: "Tinkercad", domain: "tinkercad.com", url: "https://www.tinkercad.com", use: "3D model SipBuddy", age: "All grades" },
      { name: "Tinkercad Circuits", domain: "tinkercad.com", url: "https://www.tinkercad.com/circuits", use: "Build the circuit (Grades 6–7)", alt: "or Wokwi for Grades 8–9", age: "All grades" },
      { name: "Canva", domain: "canva.com", url: "https://www.canva.com", use: "Logo and pitch slides", age: "All grades" },
      { name: "Coolors", domain: "coolors.co", url: "https://coolors.co", use: "Pick 2 brand colours", age: "All grades" },
    ],
    demo: ["Meshy (image to 3D)", "Falstad (see current flow)"],
    later: ["Tripo", "EasyEDA", "Adobe Express"],
    aiNote:
      "AI chat helpers (like ChatGPT or Gemini) are used only through your teacher, after your team has thought it through. Many have age limits (often 13+).",
    principle: ["Think", "Make", "Check with a tool"],
    notes:
      "Be clear: realistically, students use 4 tools today. Everything else is a teacher demo or for later. AI is an enabler, not a substitute for thinking.",
  },

  responsible: {
    eyebrow: "Responsible AI",
    title: "Five rules every team follows",
    rules: [
      { k: "Verify", d: "Check every fact, number and circuit with a second source or a test." },
      { k: "Disclose", d: "Name the tools you used and what you changed. Credit Meshy." },
      { k: "Own it", d: "Explain every slide without the screen." },
      { k: "Protect privacy", d: "No names, phone numbers or classmate photos in AI tools." },
      { k: "Respect copyright", d: "No copied brands, logos or characters." },
    ],
    notes: "Ask each team to say rule 3 out loud. Judges will ask what the team did without AI.",
  },

  exit: {
    eyebrow: "Exit ticket",
    title: "Wrap-up: Team Product Pack",
    handInLabel: "Hand in",
    handIn: [
      "Problem Card (table)",
      "3D model screenshots",
      "Circuit link + parts table",
      "Brand Kit",
      "6-slide plan + 60-sec pitch",
    ],
    ticketLabel: "Exit ticket (one line each)",
    ticket: ["What did we think of ourselves today?", "Where did a tool help, and where did it get it wrong?", "What is our next 30-day step?"],
    closing: "AI is an enabler, not a substitute for thinking.",
    image: { src: `${M}/wrap_team.webp`, label: "Team with their finished product pack" },
    notes:
      "Collect the pack links and the exit ticket answers. Celebrate the thinking the team did on its own.",
  },
};
