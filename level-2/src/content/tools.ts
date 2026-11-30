// Tools shown in the one-window video player on each Build/Brand page.
// Every youtubeId was checked to exist and allow embedding (YouTube oEmbed, Nov 2026).
// `start` (seconds) comes from the video's own chapter list where it has one.
//
// Senior feedback (Nov 2026): keep the list realistic for school students.
//   level "today" = students use it in the masterclass
//   level "demo"  = the teacher shows it; students watch
//   level "later" = for older students / after the masterclass

export type ToolLevel = "today" | "demo" | "later";

export type Tool = {
  name: string;
  desc: string;
  url: string; // opens the tool
  domain: string; // for the favicon
  youtubeId: string;
  start?: number;
  video: string; // video title · channel (shown as credit)
  level: ToolLevel;
};

export const LEVEL_LABEL: Record<ToolLevel, string> = {
  today: "Use today",
  demo: "Teacher demo",
  later: "Later",
};

export const build3dTools: Tool[] = [
  { name: "Tinkercad", level: "today", desc: "Build SipBuddy from simple shapes: cylinder, torus, hole.", url: "https://www.tinkercad.com", domain: "tinkercad.com", youtubeId: "gOs6Mdj7y_4", start: 72, video: "TinkerCAD Tutorial for Beginners · Skills Factory" },
  { name: "Meshy", level: "demo", desc: "Image to 3D. Teacher shows a SipBuddy concept render. Credit it as CC BY 4.0.", url: "https://www.meshy.ai", domain: "meshy.ai", youtubeId: "VC9VvhQgI7U", start: 10, video: "How to Create 3D Models with Meshy · MeshyAI (official)" },
  { name: "Tripo", level: "later", desc: "Image to 3D with free credits; for older students. Check the terms.", url: "https://www.tripo3d.ai", domain: "tripo3d.ai", youtubeId: "kiR8nGwTQCM", start: 131, video: "Tripo AI Tutorial: 3D Models from Images · 3D Print Dood" },
];

export const circuitTools: Tool[] = [
  { name: "Tinkercad Circuits", level: "today", desc: "Drag-and-drop circuits; best for Grades 6–7.", url: "https://www.tinkercad.com/circuits", domain: "tinkercad.com", youtubeId: "9RF_BZ1Cg4k", start: 21, video: "Introduction to Tinkercad Circuits · Science Buddies" },
  { name: "Wokwi", level: "today", desc: "Arduino simulator in the browser; for Grades 8–9.", url: "https://wokwi.com", domain: "wokwi.com", youtubeId: "JyMMrtaJWOg", video: "WOKWI Simulator Tutorial for Beginners · Tech at Home" },
  { name: "Falstad", level: "demo", desc: "Teacher shows current and voltage moving through a circuit.", url: "https://www.falstad.com/circuit/", domain: "falstad.com", youtubeId: "6M1pqnqkYuo", video: "How to use the Falstad Circuit Simulator · Mr. Thesing" },
  { name: "EasyEDA", level: "later", desc: "Real board layout, for later.", url: "https://easyeda.com", domain: "easyeda.com", youtubeId: "iB-n8Nbt18A", video: "How to easily design PCB in EasyEDA · Mr Innovative" },
];

export const brandTools: Tool[] = [
  { name: "Canva", level: "today", desc: "Design the logo and slides. Your name and tagline come first, from your team.", url: "https://www.canva.com", domain: "canva.com", youtubeId: "H3S0dEbR8rU", start: 18, video: "How to Make Logo in Canva · Kevin Stratvert" },
  { name: "Coolors", level: "today", desc: "Generate and lock your 2 brand colours.", url: "https://coolors.co", domain: "coolors.co", youtubeId: "hCeNdFXBv4U", video: "How to use Coolors.co · Veronika Mervart" },
  { name: "Adobe Express", level: "later", desc: "Another design tool, if you already use it.", url: "https://www.adobe.com/express/", domain: "adobe.com", youtubeId: "4jN_dnLHoiU", video: "Create a Logo with Adobe Express · Adobe Express (official)" },
];
