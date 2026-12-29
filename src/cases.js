import { roomWork, roomHistory, roomFollowUp } from "./roomWork";
import { projects } from "./profile";

const studies = {
  "Room As Home": {
    slug: "room-as-home", image: "Room as Home property search page",
    problem: "Finding a home involved more than browsing listings. Room seekers needed current availability and timely replies, while staff had to coordinate visits and keep property records in sync.",
    solution: "I connected the customer website, partner dashboards and admin tools to a shared backend. A visit update could change an appointment, a rental could cancel competing visits, and a new roommate message could reach the inbox immediately.",
    work: "I built both the recommendation cards and the ranking logic behind them. I also added live roommate chat with Socket.IO, checked message IDs to prevent duplicates and removed old listeners when users switched conversations.",
    contributions: roomWork,
    followUp: roomFollowUp,
    flowTitle: "How property recommendations work",
    decision: "Ranking every listing on every visit repeated work. I cached results by property ID for ten minutes and cleared the entry on edits so visitors could see updated matches sooner.",
    outcome: "The platform served 450+ users. My work included seven REST endpoints.",
    history: roomHistory,
    steps: [
      ["Property page", "A visitor opens a listing. The React page requests related properties by ID."],
      ["Express API", "The server checks an in-memory Map for recent recommendations."],
      ["Listing ranker", "On a cache miss, the server scores MongoDB listings by location, property type, price and furnishing."],
      ["Related homes", "The server caches the ranking and the page displays matching property cards."],
    ],
  },
  "AI Code Editor": {
    slug: "ai-code-editor",
    problem: "An AI edit can touch several files. Developers need to inspect the changes and undo a single edit without reverting unrelated work.",
    solution: "The browser workspace brings a Monaco editor, terminal and assistant together. The team’s version manager keeps file history separate from Git.",
    work: "I introduced the editor workspace, drag-and-drop interactions, terminal component and file and repository routes. I also added an early chat route and a test script.",
    decision: "Storing file contents and differences separately lets the team’s rollback system restore one file without resetting a repository. The trade-off is another version history to maintain.",
    outcome: "The workspace supports editing, terminal commands and AI requests in one interface. Individual files can be restored independently.",
    steps: [
      ["Workspace", "The developer selects a file and describes a change in the Next.js interface."],
      ["Chat route", "The app passes conversation context and a workspace reference to the agent."],
      ["Python agent", "LangGraph separates observation, planning, editing and terminal work."],
      ["File history", "The version manager retains file contents and differences for review and rollback."],
    ],
  },
  "Signature Forensics": {
    slug: "signature-forensics",
    problem: "A genuine signature varies between attempts. A convincing forgery may copy the outline while missing local texture and stroke details.",
    solution: "A Siamese network compares two signatures using learned features alongside handcrafted edge and texture descriptors.",
    work: "I helped develop the verification framework, combined image features and updated the model architecture diagram.",
    decision: "The handcrafted features were high-dimensional. We applied PCA to compress HOG and LBP descriptors before combining them with EfficientNet features.",
    outcome: "My résumé reports 98% verification accuracy across 3,400+ samples from 170 writers. The repository separately reports 95.2% best validation accuracy. The evaluation splits may differ.",
    steps: [
      ["Image pair", "A reference signature and a candidate pass through the same feature extraction process."],
      ["Feature extraction", "EfficientNet-B0 captures learned patterns. HOG captures edge directions and LBP describes texture."],
      ["Feature fusion", "PCA compresses the handcrafted descriptors before fusion. Triplet loss brings matching examples closer during training."],
      ["Distance test", "The system compares the distance between the two representations with a threshold."],
    ],
  },
  "Student Portal": {
    slug: "student-portal", repo: "https://github.com/Abhi-Trivedi05/Student_Portal",
    problem: "Semester registration involves students, administrators and faculty advisors. Payment approval alone cannot establish that a student is enrolled.",
    solution: "The portal tracks course selections, fee verification and academic approval separately so each role can act on the right record.",
    work: "I worked on registration and fee approval routes, database models and student and faculty screens. I centralized API configuration and contributed to deployment checks.",
    decision: "Separate MongoDB records require the application to coordinate multiple decisions, but preserve the distinction between payment and final approval.",
    outcome: "The registration flow connects three roles and keeps two approval decisions distinct.",
    steps: [
      ["Student", "The student chooses courses in the React interface."],
      ["Registration API", "Node.js and Express record the semester selection in MongoDB."],
      ["Fee review", "An administrator records the payment decision separately from enrollment."],
      ["Faculty approval", "A faculty advisor reviews registration and makes the final decision."],
    ],
  },
  "Cache Simulator": {
    slug: "cache-simulator", repo: "https://github.com/Abhi-Trivedi05/cache_sim2.0", image: "Cache configuration controls and hierarchy statistics",
    problem: "A hit rate alone hides the path a memory request takes through a cache hierarchy.",
    solution: "The simulator displays the latest access alongside hierarchy statistics and allows users to compare eviction policies.",
    work: "I connected the hierarchy visualization to the most recent memory access, adjusted address input and updated Next.js and Vercel configuration. The simulation engine was a team effort.",
    decision: "Showing the latest request next to cumulative statistics lets users distinguish what happened on one access from the overall trend.",
    outcome: "Users can compare three policies on the same access pattern — least recently used, first in first out and random eviction.",
    steps: [
      ["Configuration", "Choose cache sizes and an eviction policy."],
      ["Address input", "A memory request enters the configured hierarchy."],
      ["Cache hierarchy", "A miss sends the request to the next level. A full set may require eviction."],
      ["Statistics", "The interface shows the latest access and updates the cumulative hit and miss counts."],
    ],
  },
  NexusFlow: {
    slug: "nexusflow",
    problem: "Independent workflow jobs should be able to run concurrently while services retain a consistent record of progress.",
    solution: "Services exchange workflow events asynchronously through Kafka. PostgreSQL records state and Redis caches frequently requested data.",
    work: "I designed the event-driven platform, integrated messaging, caching and state storage, and containerized services with Docker.",
    decision: "I separated short-lived cached data from durable workflow state. This keeps the cache replaceable while making PostgreSQL responsible for the workflow record.",
    outcome: "The platform supports concurrent job execution and persistent workflow tracking. Throughput and latency have not been benchmarked publicly.",
    steps: [
      ["Workflow", "A workflow groups jobs that can proceed independently."],
      ["Kafka", "Events let services exchange work without waiting for a synchronous response."],
      ["Node.js services", "Containerized services run jobs concurrently and use Redis for frequently accessed data."],
      ["PostgreSQL", "The database stores workflow state as work progresses."],
    ],
  },
  "Checking AI image captions": {
    slug: "caption-verification",
    problem: "A fluent caption can name objects that never appear in the image. A single similarity score can hide which word caused the mismatch.",
    solution: "A seven-agent system checks individual object claims against visual evidence and scores consistency across the image and caption.",
    work: "I designed the multimodal system and built the object verification and consistency scoring pipelines using CLIP, DETR, BLIP-2, retrieval and visual grounding.",
    decision: "Checking individual claims makes discrepancies easier to explain. Missing detector evidence still requires review because a detector can overlook a real object.",
    outcome: "The seven-agent pipeline links object claims to supporting evidence. No measured reduction in hallucinations is available.",
    steps: [
      ["Image + caption", "The system receives a visual scene and a generated description."],
      ["Object claims", "Individual object mentions become separate questions about the image."],
      ["Visual grounding", "Retrieval and multimodal analysis look for evidence for each claim."],
      ["Consistency score", "The pipeline scores alignment and identifies claims that need review."],
    ],
  },
};

export const cases = projects.map(([role,title,stack,,link]) => ({
  role,title,stack,link,...studies[title], href: "?project=" + studies[title].slug,
}));
