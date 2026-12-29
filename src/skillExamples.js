import { projects, research } from "./profile";
import { RESUME_LINK } from "./utils";

const github = "https://github.com/Abhi-Trivedi05/";
const contexts = {
  ...Object.fromEntries(projects.map(([, title,,, link]) => [title, link || RESUME_LINK])),
  "Gymkhana portal": RESUME_LINK,
  "ICVGIP 2025": research.paper,
  "Movie recommendation system": github + "movie-recommendation-system",
  "Inventory management system": github + "Inventory_management_system",
  "Prompt engineering course": "/credentials/udemy.webp",
  "Portfolio": github + "portfolio",
};

const examples = [
  ["Room As Home", "React, Tailwind CSS, Full-stack development", "I built the property recommendation cards and the ranking logic that supplies them."],
  ["Room As Home", "Node.js, Express.js, REST APIs", "I built seven REST endpoints and limited property queries to the fields the interface needed."],
  ["Room As Home", "MongoDB", "The backend used Mongoose to access listing data. I added a lookup for cities with active roommate posts."],
  ["Room As Home", "Socket.IO, Debugging", "I replaced polling with live chat updates and checked message IDs to prevent duplicate messages."],
  ["Student Portal", "MongoDB, Node.js, Express.js, REST APIs, Full-stack development", "I worked on separate records and routes for course registration, fee verification and faculty approval."],
  ["Student Portal", "React", "I worked on the student and faculty interfaces for semester registration."],
  ["Gymkhana portal", "Next.js, Node.js, REST APIs, Agile/Scrum", "I coordinated Agile sprints and built interfaces and APIs for club management and event registration."],
  ["Cache Simulator", "Next.js, Vercel", "I updated the Next.js and Vercel deployment settings for the interactive cache simulator."],
  ["Cache Simulator", "React", "I connected the cache hierarchy display to the latest memory access."],
  ["NexusFlow", "Apache Kafka", "I used Kafka to pass workflow events between services asynchronously."],
  ["NexusFlow", "PostgreSQL, SQL", "I used PostgreSQL to store each workflow’s state as jobs ran across services."],
  ["NexusFlow", "Docker", "I packaged the workflow services in Docker containers."],
  ["Inventory management system", "MySQL, SQL", "The inventory project includes the mysql2 database driver."],
  ["Movie recommendation system", "Python, Pandas, NumPy", "My Python notebook uses Pandas data frames to prepare movie data and imports NumPy for numerical work."],
  ["Movie recommendation system", "Scikit-learn, NLP, Machine learning", "I used CountVectorizer to turn movie text into numerical features, filtering English stop words and limiting the vocabulary to 5,000 terms."],
  ["Signature Forensics", "Python, PyTorch, EfficientNet, Deep learning, Computer vision", "Our PyTorch pipeline combines EfficientNet-B0 features with edge and texture descriptors to compare signatures."],
  ["Signature Forensics", "Siamese networks, Machine learning, Image processing", "Our Siamese network compares signatures by measuring the distance between their feature vectors."],
  ["ICVGIP 2025", "Document forensics, Deep learning, Image processing, Computer vision, Machine learning", "We compared three neural networks on 7,000 authentic and tampered images to detect splicing."],
  ["Prompt engineering course", "Prompt engineering", "I completed a Udemy course on writing prompts for ChatGPT."],
  ["Portfolio", "Git, React, Tailwind CSS", "I use Git to track changes to this portfolio, built with React and Tailwind CSS."],
];

export function examplesFor(skill) {
  return examples.filter(([, list]) => list.split(", ").includes(skill))
    .map(([title,, detail]) => ({ title, detail, href: contexts[title] }));
}
