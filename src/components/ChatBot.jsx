import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Bot, X, Expand, Shrink, RotateCcw, ArrowUp, Square, BriefcaseBusiness, ArrowUpRight, Download, RefreshCw } from "lucide-react";
import { projects } from "../profile";
import { RESUME_LINK } from "../utils";
import { readKnowledge } from "../knowledge";
import notes from "../knowledge.md?raw";
import { findProject, internshipAnswer, portfolioAnswer, projectAnswer } from "../portfolioAnswer";
import { streamAnswer } from "../chatStream";
import { CopyButton } from "./CopyButton";
import "./chat.css";

const ChatMarkdown = lazy(() => import("./ChatMarkdown"));
const knowledge = readKnowledge(notes);
const key = "abhi.chat.v1";
const empty = { turns: [], recruiter: false, topic: "" };
const sections = {
  research: "Research", projects: "Projects", journey: "Journey", skills: "Skills", certifications: "Certificates",
  activity: "Coding activity", contact: "Contact", about: "About Abhi"
};
function restore() {
  try {
    const data = JSON.parse(sessionStorage.getItem(key));
    if (Array.isArray(data?.turns)) return data;
  } catch { /* Private browsing may disable storage. */ }
  return empty;
}
function sectionFor(q, topic) {
  if (/contact|hire|reach|available|open for work|availability/i.test(q)) return "contact";
  if (/research|publication|paper|splicing|icvgip/i.test(q) && !/certif/i.test(q)) return "research";
  if (/certif|award/i.test(q)) return "certifications";
  if (/activity|leetcode|coding stats/i.test(q)) return "activity";
  if (/intern|experience|education|college|journey/i.test(q)) return "journey";
  if (topic || /project/i.test(q)) return "projects";
  if (/skills|stack/i.test(q)) return "skills";
  return "about";
}
function fallback(question, topic) {
  if (/open for work|availability|available/i.test(question)) return "Abhi is open for work. Contact him at abhitrivedi2005@gmail.com to discuss roles and start dates.";
  if (/hire|sde role|recruiter|role fit/i.test(question)) return "Abhi has production experience across frontend and backend development. At Room As Home he built roommate search and live chat, automated property availability updates and connected partner scheduling to the admin dashboard. His work included seven REST endpoints. He also worked on computer vision research at IIIT Vadodara.";
  return projectAnswer(question, topic, knowledge)?.answer ||
    internshipAnswer(question, topic, knowledge) || knowledge[topic]?.Summary ||
    portfolioAnswer(question, topic, new URL(RESUME_LINK, location.origin).href);
}

function IconButton({ label, children, ...props }) {
  return <button type="button" title={label} aria-label={label} {...props}>{children}</button>;
}

export default function ChatBot() {
  const [session, setSession] = useState(restore);
  const { turns, recruiter, topic } = session;
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(null);
  const request = useRef(null);
  const feed = useRef(null);
  const follow = useRef(true);
  const input = useRef(null);
  const launcher = useRef(null);
  const last = turns.at(-1);

  useEffect(() => {
    try {
      if (!turns.length && !topic && !recruiter) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, JSON.stringify(session));
    } catch { /* Keep the current in-memory session. */ }
  }, [session, turns, topic, recruiter]);
  useEffect(() => {
    if (open && follow.current && feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [open, pending, session, wide]);
  useEffect(() => {
    if (open && window.innerWidth > 700) input.current?.focus();
  }, [open]);
  useEffect(() => () => request.current?.abort(), []);

  function close() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }
  function reset() {
    request.current?.abort();
    request.current = null;
    setPending(null);
    setSession(empty);
    setDraft("");
    input.current?.focus();
  }
  async function ask(value, retry = false) {
    const question = value.trim();
    if (!question || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const history = retry ? turns.slice(0, -1) : turns;
    const named = findProject(question.toLowerCase().replace(/[-_]/g, " "))?.[1];
    const general = /icvgip|publication|research paper|splicing|all projects|other projects|about abhi|his skills|his experience|hire|available|contact|education|certificates|coding activity/i.test(question);
    const focus = retry ? last.topic : named || (general ? "" : topic);
    const context = focus ? history.filter(t => t.topic === focus) : history;
    let text = "", status = "";
    const turn = { question, topic: focus, section: sectionFor(question, focus) };
    follow.current = true;
    setDraft("");
    setSession({ turns: history, topic: focus, recruiter });
    setPending({ ...turn, text });
    const messages = context.filter(t => t.text && t.status !== "Stopped").slice(-6).flatMap(t => [
      { role: "user", content: t.question },
      { role: "assistant", content: t.text.slice(0, 4000) }
    ]);
    messages.push({ role: "user", content: question });
    try {
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(30000)]);
      await streamAnswer({ messages, topic: focus, recruiter }, signal, chunk => {
        text = chunk;
        if (request.current === controller) setPending({ ...turn, text });
      });
    } catch {
      if (controller.signal.aborted) status = "Stopped";
      else if (text) status = "Interrupted";
      else {
        text = fallback(question, focus);
        status = "From the portfolio · AI unavailable";
      }
    } finally {
      if (request.current === controller) {
        request.current = null;
        setSession(s => ({ ...s, turns: [...history, { ...turn, text, status }].slice(-30) }));
        setPending(null);
      }
    }
  }

  const questions = topic === "Room As Home"
    ? ["How did caching work?", "How did chat work?", "What did Abhi contribute?"]
    : topic
    ? ["What did Abhi contribute?", "How does it work?", "What tech stack did he use?"]
    : recruiter
      ? ["Why hire Abhi for an SDE role?", "Is Abhi open for work?", "Summarize his experience", "How can I contact him?"]
      : ["Tell me about Abhi", "Explore all projects", "Tell me about the ICVGIP paper", "What are his skills?", "Show his experience", "Why hire Abhi?"];
  const visible = pending ? [...turns, pending] : turns;
  return <>
    <button ref={launcher} className="chat-launch" hidden={open} aria-label="Toggle chatbot"
      data-hover-text="Ask Abhi’s Bot" onClick={() => { follow.current = true; setOpen(true); }}>
      <Bot size={25}/><span/>
    </button>
    {open && <aside data-lenis-prevent className={"abhi-chat" + (wide ? " expanded" : "")}
      role="dialog" aria-label="Abhi’s Bot" onKeyDown={e => { if (e.key === "Escape") close(); }}>
      <header>
        <div className="bot-mark"><Bot size={21}/></div>
        <div className="grow"><b>Abhi’s Bot</b><small>{pending ? "Responding…" : "Portfolio assistant"}</small></div>
        <IconButton label="Reset conversation" onClick={reset}><RotateCcw size={16}/></IconButton>
        <IconButton className="resize-chat" label={wide ? "Collapse" : "Expand"} onClick={() => setWide(!wide)}>{wide ? <Shrink size={16}/> : <Expand size={16}/>}</IconButton>
        <IconButton label="Close chat" onClick={close}><X size={19}/></IconButton>
      </header>
      <div className="chat-tools">
        <button disabled={!!pending} aria-pressed={recruiter} onClick={() => {
          follow.current = true; setSession({ ...session, recruiter: !recruiter, topic: "" });
        }}><BriefcaseBusiness size={14}/>Recruiter mode</button>
        <select aria-label="Project context" value={topic} disabled={!!pending} onChange={e => {
          follow.current = true; setSession({ ...session, topic: e.target.value });
        }}>
          <option value="">All projects</option>
          {projects.map(([, name]) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className="chat-feed" ref={feed} onScroll={e => {
        const el = e.currentTarget;
        follow.current = el.scrollHeight - el.clientHeight - el.scrollTop < 65;
      }}>
        {!visible.length && <div className="chat-welcome">
          <h2>{topic || (recruiter ? "Meet Abhi Trivedi" : "What would you like to know?")}</h2>
          <p>{topic ? knowledge[topic]?.Summary : recruiter ? "Explore Abhi’s experience, availability and fit for your team." : "Ask about Abhi’s work, research or the engineering behind his projects."}</p>
        </div>}
        {visible.map((turn,i) => {
          const active = turn === pending;
          const url = projects.find(([, name]) => name === turn.topic)?.[4];
          return <div key={i} className="chat-turn">
            <p className="chat-question">{turn.question}</p>
            {turn.text && <Suspense fallback={<p>{turn.text}</p>}><ChatMarkdown text={turn.text} question={turn.question}/></Suspense>}
            {active ? <span className="chat-caret" aria-label="Generating"/> : <>
              {turn.status && <small>{turn.status}</small>}
              <div className="chat-links">
                <a href={"#" + turn.section} onClick={e => {
                  e.preventDefault(); close();
                  document.getElementById(turn.section)?.scrollIntoView({behavior:"smooth"});
                }}>{sections[turn.section]} <ArrowUpRight size={13}/></a>
                {url && <a href={url} target="_blank" rel="noreferrer">{url.includes("github.com") ? "Repository" : "Live app"} <ArrowUpRight size={13}/></a>}
                {turn.text && <CopyButton label="Copy response" getText={() => turn.text}/>}
                {turn === last && !pending && <IconButton label="Regenerate answer" onClick={() => ask(turn.question,true)}><RefreshCw size={14}/></IconButton>}
              </div>
            </>}
          </div>;
        })}
        {!pending && <div className="chat-choices">
          {questions.filter(q => q !== last?.question).map(q => <button key={q} onClick={() => ask(q)}>{q}</button>)}
          <a href={RESUME_LINK} download><Download size={14}/>Download résumé</a>
        </div>}
      </div>
      <form onSubmit={e => { e.preventDefault(); ask(draft); }}>
        <input aria-label="Ask Abhi’s Bot" ref={input} maxLength={1500} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Ask about Abhi…"/>
        {pending ? <IconButton label="Stop generating" onClick={() => request.current?.abort()}><Square size={14} fill="currentColor"/></IconButton>
          : <button type="submit" disabled={!draft.trim()} aria-label="Send question"><ArrowUp size={19}/></button>}
      </form>
    </aside>}
  </>;
}
