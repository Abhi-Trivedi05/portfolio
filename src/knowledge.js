import { roomWork, roomHistory, roomFollowUp } from "./roomWork.js";
// Ignore blank prompts so an unfinished topic never becomes a chatbot fact.
export function readKnowledge(markdown) {
  const entries = {};
  let topic, heading;
  for (const line of markdown.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/)) {
    if (line.startsWith("## ")) {
      topic = line.slice(3).trim();
      heading = "Summary";
    } else if (line.startsWith("### ")) {
      heading = line.slice(4).trim();
    } else if (topic && line.trim()) {
      const section = entries[topic] ??= {};
      section[heading] = [section[heading], line.trim()].filter(Boolean).join(" ");
    }
  }
  const room = entries["Room As Home"];
  if (room) {
    const topics = { ...roomWork, "Commit history": roomHistory, "After the internship": roomFollowUp };
    for (const [key, value] of Object.entries(topics)) {
      room[key] = value.replace(/\bI\b/g, "Abhi");
    }
  }
  return entries;
}
