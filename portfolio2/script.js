document.getElementById("year").textContent = new Date().getFullYear();

// Chatbot answers. Add or edit entries to teach it new things.
const answers = [
  { keys: ["hi", "hello", "hey"], reply: "Hello! Ask me about Shyam's skills, projects, hackathons, resume or contact details." },
  { keys: ["who", "about", "name", "yourself"], reply: "Shyam Sundar Jha is a third-year B.Tech CSE student from Kolkata who builds full-stack apps and AI prototypes." },
  { keys: ["skill", "tech", "stack", "language"], reply: "C, C++, JavaScript, React.js, Node.js, Express.js, MongoDB, PostgreSQL, Python and Java (basic), plus LLM integration, embeddings and YOLO." },
  { keys: ["project", "built", "build"], reply: "Four projects: DriveChat AI (WhatsApp returns assistant), a Spotify-style music platform, an AI Drone System and a Bank Ledger System. See the Projects section." },
  { keys: ["drivechat", "whatsapp", "chatbot"], reply: "DriveChat AI answers return and exchange questions on WhatsApp using LLMs and pgvector search over company documents." },
  { keys: ["drone", "yolo"], reply: "The AI Drone System uses YOLO for real-time detection. Shyam, in a team of 6, built the React frontend and presented the project." },
  { keys: ["music", "spotify"], reply: "A full-stack music platform with artist and listener roles, built with Node.js, Express.js, MongoDB and React." },
  { keys: ["bank", "ledger"], reply: "The Bank Ledger System simulates online transactions with email-confirmed registration, transfers and history." },
  { keys: ["hackathon", "award", "won", "achievement", "hypnexis"], reply: "Shyam won the Best Track Award in HealthTech at Hypnexis 2026 (Manipal University Jaipur) and was shortlisted at Fusionix 2026 (UEM Kolkata)." },
  { keys: ["education", "college", "study", "cgpa", "sgpa", "degree"], reply: "B.Tech in Computer Science and Engineering (MAKAUT) at Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex, SGPA 8.05 through the 4th semester. Expected 2028." },
  { keys: ["certif", "workshop", "course"], reply: "Android App Development, Generative AI, Aptitude Training and a Cyber Security workshop." },
  { keys: ["resume", "cv"], reply: "Use the Download resume button in the Resume section to get the PDF." },
  { keys: ["intern", "job", "hire", "opportunit"], reply: "Shyam is looking for software engineering internships. Please use the Contact section to reach out." },
  { keys: ["contact", "email", "phone", "reach", "linkedin", "github"], reply: "Email: shyamsundarjha58@gmail.com. Phone: +91 91230 53735. LinkedIn and GitHub links are in the Contact section." }
];
const fallback = "I do not have an answer for that yet. Try asking about skills, projects, hackathons, education or contact.";

const toggle = document.getElementById("chat-toggle");
const box = document.getElementById("chat-box");
const log = document.getElementById("chat-log");
const input = document.getElementById("chat-input");
const quick = document.getElementById("chat-quick");

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}
function ask(text) {
  const q = text.trim().toLowerCase();
  if (!q) return;
  addMsg(text.trim(), "user");
  const hit = answers.find(a => a.keys.some(k => q.includes(k)));
  setTimeout(() => addMsg(hit ? hit.reply : fallback, "bot"), 300);
  input.value = "";
}
["Skills", "Projects", "Hackathons", "Resume", "Contact"].forEach(label => {
  const b = document.createElement("button");
  b.textContent = label;
  b.addEventListener("click", () => ask(label));
  quick.appendChild(b);
});
toggle.addEventListener("click", () => {
  box.hidden = !box.hidden;
  if (!box.hidden && !log.children.length) addMsg("Hi! How can I help you?", "bot");
  if (!box.hidden) input.focus();
});
document.getElementById("chat-send").addEventListener("click", () => ask(input.value));
input.addEventListener("keydown", e => { if (e.key === "Enter") ask(input.value); });
