import { wantsTable } from "../../src/chatFormat.js";
import { readFileSync } from "node:fs";
import { readKnowledge } from "../../src/knowledge.js";
import { projects, credentials, skills, highlights, journey, schooling, research } from "../../src/profile.js";

const limits = new Map();
function allowed(ip) {
  const now = Date.now();
  for (const [key, entry] of limits) if (entry.until <= now) limits.delete(key);
  const entry = limits.get(ip) || { count: 0, until: now + 60000 };
  limits.set(ip, entry);
  return ++entry.count <= 12;
}

function prompt(topic, recruiter, question) {
  const knowledge = readKnowledge(readFileSync("src/knowledge.md", "utf8"));
  const focus = Object.hasOwn(knowledge, topic) ? topic : "";
  const facts = { research, schooling, journey, skills, highlights, projects,
    credentials: credentials.map(({ title, issuer, date, detail }) => ({ title, issuer, date, detail })),
    notes: focus ? knowledge[focus] : knowledge };
  return `You are Abhi’s Bot, a portfolio assistant. Answer in third person about Abhi Trivedi only.
He is based in Kanpur, India and open for work. Start dates, salary and preferred arrangements are unspecified.
Email abhitrivedi2005@gmail.com, phone +91 8355021882, GitHub Abhi-Trivedi05, LinkedIn abhi-trivedii05, LeetCode 4Z9uB0nG4c.
${recruiter ? "Recruiter mode: lead with relevant evidence for the role, concrete results and clear limits. Keep answers scannable." : "Be conversational and concise."}
${focus ? "Current project: " + focus + ". Resolve follow-ups about this project using the detailed notes." : ""}
Use only documented facts about Abhi. Distinguish individual contributions from team functionality. Never invent metrics, tools, API paths or personal preferences. For technical follow-ups, explain tradeoffs and design in depth, clearly labeling illustrative examples. If asked for code, give a short original example, not claimed source code.
Answer the latest question directly. Use one or two conversational paragraphs for explanations. For multiple distinct points, use short Markdown bullets with occasional bold labels. Avoid repeating headings or copying the layout of earlier answers.
${wantsTable(question) ? "The latest question requests a table. Keep it compact." : "Do not use tables or pipe-separated rows, even for comparisons. Use prose or bullets."}
Separate paragraphs with blank lines. Use fenced language-tagged blocks for code. No HTML or escaped bullets. Navigation buttons are added separately.
Portfolio facts: ${JSON.stringify(facts)}`;
}

export async function chat(req, env, ip) {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  if (!allowed(ip)) return new Response(null, { status: 429 });
  const { messages, topic, recruiter } = await req.json().catch(() => null) || {};
  if (!Array.isArray(messages) || !messages.length || messages.length > 13 ||
    messages.at(-1)?.role !== "user" || messages.some(m => !["user","assistant"].includes(m?.role) ||
    typeof m.content !== "string" || !m.content.trim() || m.content.length > 4000))
    return new Response(null, { status: 400 });

  const providers = env.GROQ_API_KEY
    ? ["openai/gpt-oss-120b","openai/gpt-oss-20b","qwen/qwen3.8-27b"].map(model =>
      ["https://api.groq.com/openai/v1/chat/completions", env.GROQ_API_KEY, model])
    : [
      ["https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", env.GEMINI_API_KEY, "gemini-1.5-flash"],
      ["https://api.openai.com/v1/chat/completions", env.OPENAI_API_KEY, "gpt-4o-mini"],
      ["https://api.puter.com/puterai/openai/v1/chat/completions", env.PUTER_AUTH_TOKEN, "gpt-4o-mini"]
    ];
  const history = [{ role: "system", content: prompt(topic, recruiter === true, messages.at(-1).content) }, ...messages];
  for (const [url, key, model] of providers) {
    if (!key || req.signal.aborted) continue;
    try {
      const result = await fetch(url, {
        method: "POST", signal: req.signal,
        headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
        body: JSON.stringify({ model, messages: history, stream: true, max_tokens: 1200,
          ...(model.includes("gpt-oss") ? { reasoning_effort: "low" } : {}) })
      });
      if (result.ok && result.body) return new Response(result.body, {
        headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" }
      });
      await result.body?.cancel();
      if (![404, 429, 502, 503].includes(result.status)) break;
    } catch { break; }
  }
  return new Response(null, { status: 503 });
}

export default (req, context) => chat(req, process.env, context.ip);
