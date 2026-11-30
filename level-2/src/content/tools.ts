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
];

export const circuitTools: Tool[] = [
  { name: "Tinkercad Circuits", level: "today", desc: "Drag-and-drop circuits; best for Grades 6–7.", url: "https://www.tinkercad.com/circuits", domain: "tinkercad.com", youtubeId: "9RF_BZ1Cg4k", start: 21, video: "Introduction to Tinkercad Circuits · Science Buddies" },
  { name: "Wokwi", level: "today", desc: "Arduino simulator in the browser; for Grades 8–9.", url: "https://wokwi.com", domain: "wokwi.com", youtubeId: "JyMMrtaJWOg", video: "WOKWI Simulator Tutorial for Beginners · Tech at Home" },
];

export const brandTools: Tool[] = [
  { name: "Canva", level: "today", desc: "Design the logo and slides. Your name and tagline come first, from your team.", url: "https://www.canva.com", domain: "canva.com", youtubeId: "H3S0dEbR8rU", start: 18, video: "How to Make Logo in Canva · Kevin Stratvert" },
  { name: "Coolors", level: "today", desc: "Generate and lock your 2 brand colours.", url: "https://coolors.co", domain: "coolors.co", youtubeId: "hCeNdFXBv4U", video: "How to use Coolors.co · Veronika Mervart" },
];
