import { research, credentials, highlights, journey, schooling, projects, skills } from "./profile.js";

const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim();
export function findProject(q) {
  return projects.find(([, title]) => q.includes(normalize(title))) ||
    projects.find(([, title]) => ({
      "Room As Home": /\brah\b|room as home|roomashome/,
      "AI Code Editor": /code editor|dynamic ide|ai editor/,
      "Signature Forensics": /signature/,
      "Cache Simulator": /cache sim/,
      "Checking AI image captions": /vlm|caption|hallucination/,
      NexusFlow: /nexus/
    })[title]?.test(q));
}

export function projectAnswer(text, previous, knowledge) {
  const q = normalize(text);
  const explicit = findProject(q);
  if (!explicit && /all projects|other projects|his skills|his github|abhi s github|resume|leetcode|education/.test(q)) return null;
  const project = explicit || findProject(normalize(previous));
  if (!project) return null;
  const [, title,,, link] = project;
  const notes = knowledge[title];
  if (!notes || title === "Room As Home" || /internship|certificate|contact|linkedin/.test(q)) return null;

  let answer;
  if (/github|repo link|live link|url|website link/.test(q)) {
    const github = link?.startsWith("https://github.com/");
    const url = /github|repo/.test(q) && title === "Student Portal" ? "https://github.com/Abhi-Trivedi05/Student_Portal"
      : /github|repo/.test(q) && title === "Cache Simulator" ? "https://github.com/AnkeshM/cache_sim"
      : link;
    answer = github && /live link|website link/.test(q) ? "Only the repository is listed. " + link : url || "No link is listed for " + title + ".";
  } else if (/accuracy|evaluat|metrics|results/.test(q)) {
    answer = notes.Evaluation || (title === "NexusFlow" || title === "Checking AI image captions" ? "Abhi’s résumé does not provide measured results for " + title + "." : "");
  } else if (/contribut|his role|personally|responsibilit|what did abhi do/.test(q)) {
    answer = notes["My contribution"];
  } else if (/stack|technolog|tools|languages|framework/.test(q)) {
    answer = notes["Tech stack"];
  } else if (/deeper|go deep|more deep|more detail|elaborate|tell me more|in depth|expand on/.test(q)) {
    answer = [notes["My contribution"], notes["How it works"], notes["Tech stack"]].filter(Boolean).join("\n\n");
  } else if (/how .*work|architecture|pipeline|algorithm|workflow|explain/.test(q)) {
    answer = notes["How it works"];
  } else if (findProject(q) && /what is|tell me about|describe|overview/.test(q)) {
    answer = notes.Summary;
  }
  return answer ? { title, answer } : null;
}

export function internshipAnswer(text, previous, knowledge) {
  const q = normalize(text);
  const named = /room as home|roomashome|\brah\b/;
  const followUp = /deeper|more detail|go (more )?deep|elaborate|explain further|tell me more|expand on|in depth|how did he do/;
  const direct = named.test(q) || /(?:his|abhi s|sde|your) intern(?:ship)?\b/.test(q);
  if (!direct && !named.test(normalize(previous))) return "";
  const project = findProject(q);
  if (project && project[1] !== "Room As Home") return "";
  if (/link|url|certificate|salary|stipend|contact|where|when/.test(q)) return "";

  const notes = knowledge["Room As Home"];
  if (!notes) return "";
  const { Summary, ...details } = notes;
  const fields = Object.entries(details);
  const topics = [
    [/commit|git history/, "Commit history"],
    [/august|after the internship|mobile app/, "After the internship"],
    [/vacan|rental|automation|rented/, "Rental automation"],
    [/visiting partner|appointment|schedul|site visit/, "Visit scheduling"],
    [/analytic|view count|view tracking/, "Property analytics"],
    [/referral|signup|password|coupon|wallet/, "Accounts and referrals"],
    [/support|ticket|moderation/, "Support and moderation"],
    [/filter|maptiler|infinite scroll|nearby/, "Property discovery"],
    [/cache|caching|redis/, "Caching implementation"],
    [/socket|chat|polling|duplicate/, "Real-time chat"],
    [/roommate/, "Roommate matching"],
    [/recommend|ranking/, "Recommendations"],
    [/admin|moderat/, "Admin tools"],
    [/unlock|coin|route guard|access control/, "Access control"],
    [/challenge|hardest|difficult/, "Engineering challenge"],
    [/impact|results|metrics|latency/, "Results"],
    [/responsibilit|personally|independent|contribut|his role/, "Individual responsibilities"],
    [/tech stack|technologies|framework|language|stack|database/, "Tech stack"],
    [/backend|endpoints/, "Backend"]
  ];
  if (/features/.test(q)) return [Summary, details["Property discovery"], details["Accounts and referrals"], details["Support and moderation"]].filter(Boolean).join("\n\n");
  const topic = topics.find(([pattern]) => pattern.test(q));
  if (topic && details[topic[1]]) return details[topic[1]];
  if (followUp.test(q)) {
    return ["Roommate matching", "Visit scheduling", "Rental automation", "Property analytics"]
      .map(key => details[key]).filter(Boolean).join("\n\n");
  }

  const match = fields.find(([heading]) => q.includes(normalize(heading)));
  if (match) return match[1];
  if (!direct || !/what.*(did|do|work)|experience|responsibilit|contribut|internship|tell me about/.test(q)) return "";
  return Summary || "";
}

export function portfolioAnswer(text, previous, resume) {
  const q = normalize(text);
  if (/\b(resume|cv)\b/.test(q)) return "Abhi’s résumé: " + resume;
  const deeper = /deeper|more detail|go (more )?deep|elaborate|explain further|tell me more|expand on/.test(q);
  const project = findProject(q) || ((deeper || /\b(it|that project|its|this project)\b/.test(q)) && findProject(normalize(previous)));
  if (project && !/certif|credential/.test(q)) {
    const [role, title, stack, description, link] = project;
    const summary = /tech|stack|built with|language/.test(q) ? stack : description;
    return title + " · " + role + "\n" + summary + (link ? "\n" + link : "");
  }
  if (/linkedin/.test(q)) return "https://www.linkedin.com/in/abhi-trivedii05/";
  if (/github/.test(q)) return "https://github.com/Abhi-Trivedi05";
  if (/leetcode/.test(q)) return "https://leetcode.com/u/4Z9uB0nG4c/";
  if (/instagram/.test(q)) return "https://www.instagram.com/abhi_trivedii_45/";
  if (/contact|e ?mail|hire|reach|phone|number|call/.test(q)) return "You can reach Abhi at abhitrivedi2005@gmail.com or +91 8355021882.";
  const schoolInfo = schooling.school + "\n" + schooling.results;
  if (/\b(school|schooling|10th|12th|class 10|class 12|pcm)\b/.test(q) && !/amazon|summer/.test(q)) return schoolInfo;
  if (/where.*(based|from|live)|location/.test(q)) return "Abhi is based in Kanpur, India.";
  if (/college|education|degree|cpi|cgpa|gpa|graduat|university|stud(y|ies)/.test(q)) {
    const [date, degree, college] = journey.at(-1);
    return degree + " at " + college + "\n" + date + " (expected graduation)" + (q.includes("education") ? "\n\n" + schoolInfo : "");
  }
  if (/\bsac\b/.test(q)) return credentials.find(c => c.title.startsWith("SAC")).detail;
  const cert = credentials.find(c => q.includes(normalize(c.issuer)) || q.includes(normalize(c.title)));
  if (cert && !/research|paper|publication/.test(q)) return [cert.title, cert.date, cert.detail].filter(Boolean).join("\n");
  if (/certif|credential|hackathon/.test(q)) return credentials.map(c => c.issuer + " · " + c.title).join("\n");
  if (/paper|publication|research|splicing|icvgip|forensic/.test(q)) return [research.title, research.authors.join(", "), research.abstract, research.paper].join("\n\n");
  if (/achievement|award|leader/.test(q)) return highlights.map(row => row[3]).join("\n");
  if (/teaching|gymkhana|intern|experience|work history|jobs?\b/.test(q)) {
    const roles = journey.slice(0,-1).filter(([,title]) => /teaching/.test(q) ? title.includes("Teaching") : /gymkhana|web dev/.test(q) ? title.includes("Web") : !q.includes("intern") || title.includes("Intern"));
    return roles.map(([date,title,org,body]) => title + " · " + org + " (" + date + ")\n" + body).join("\n\n");
  }
  if (/project|portfolio|built/.test(q)) return "Abhi’s featured projects are listed below. Ask about any one for details.\n" + projects.map(row => "• " + row[1]).join("\n");
  const skill = skills.flatMap(row => row[3].split(", ")).find(name => normalize(name).length > 2 && (" " + q + " ").includes(" " + normalize(name) + " "));
  if (skill && !/skills|stack/.test(q)) return skill + " is listed among Abhi’s skills.";
  if (/language/.test(q)) return skills[0][3];
  if (/skill|tech|stack|framework|machine learning/.test(q)) return skills.map(row => row[1] + " — " + row[3]).join("\n");
  if (/^(hi|hey|hello)\b|who (is|are)|about (him|abhi|you)|introduce/.test(q)) return "Abhi Trivedi studies computer science at IIIT Vadodara. He works on backend systems and computer vision and completed an SDE internship at Room As Home.";
  return "I don’t have a matching answer in Abhi’s portfolio. Try “What did Abhi do at Room As Home?” or “What’s his CPI?”";
}
