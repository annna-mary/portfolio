/* ========= EDIT YOUR DETAILS HERE ========= */
const links = { github: "", linkedin: "", email: "" };  // paste your URLs and email
const photoPath = "";   // e.g. "images/me.jpg"
const resumePath = "";  // e.g. "resume.pdf"

// Delete any skill you have not learned yet
const skills = {
  "Programming": ["C", "Python", "Java", "JavaScript"],
  "Web development": ["HTML", "CSS", "JavaScript"],
  "CS fundamentals": ["Data Structures and Algorithms", "OOP", "DBMS", "Computer Networks", "Operating Systems"],
  "Tools": ["Git and GitHub", "VS Code", "MySQL", "Linux basics"]
};

// [category, title, description, year, image path, link]
const achievements = [
  ["Academic", "Semester result", "Add your grade, rank or department award."],
  ["Programming", "Coding challenges", "Add problems solved or a contest you joined."],
  ["Project", "First website", "Add a project you completed and what you learned."],
  ["Technical events", "Hackathon or workshop", "Add the event name and your role."],
  ["Learning", "Online course", "Add a course you finished, such as NPTEL."],
  ["Leadership", "Volunteering", "Add an event you helped run or a peer session."]
].map(([cat, title, text]) => ({ cat, title, text, date: "[Academic year]", image: "", link: "" }));

// [title, description, technologies]  Add repo and demo URLs when ready
const projects = [
  ["Portfolio website", "A responsive site about my learning journey.", "HTML, CSS, JavaScript"],
  ["Simple calculator", "Basic arithmetic with a clean keypad.", "HTML, CSS, JavaScript"],
  ["Student record system", "Add, search and update student records.", "Python"],
  ["To-do list", "Add, complete and remove daily tasks.", "JavaScript"],
  ["Library management", "Track books, members and returns.", "Python, MySQL"],
  ["Number guessing game", "Guess a secret number using hints.", "Python"],
  ["Tic-Tac-Toe", "A two-player board game.", "HTML, CSS, JavaScript"]
].map(([title, text, tech]) => ({ title, text, tech, image: "", repo: "", demo: "" }));

const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course completion"]
  .map(name => ({ title: `[${name} certificate]`, org: "[Issuing organisation]", date: "[Completion date]", image: "" }));

const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"];

/* ========= HELPERS ========= */
const $ = id => document.getElementById(id);

// Makes a simple picture placeholder when no image path is given
function placeholder(label, w = 400, h = 260) {
  // Flat colourful artwork; the colour depends on the label
  const sets = [["#5e0b15","#f2e394"],["#f2e394","#5e0b15"],["#8a2431","#f2e394"],["#e9cf78","#7a1a26"]];
  const n = [...label].reduce((t, c) => t + c.charCodeAt(0), 0);
  const [back, front] = sets[n % sets.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="${back}"/><path d="M-20 230L420 60" stroke="${front}" stroke-width="12"/><circle cx="${80 + n % 90}" cy="85" r="52" fill="${front}"/><rect x="${230 + n % 60}" y="150" width="70" height="70" rx="${n % 2 ? 35 : 8}" fill="${front}"/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const picture = (path, label) => `<img src="${path || placeholder(label)}" alt="${label}">`;

function toast(message) {
  $("toast").textContent = message;
  setTimeout(() => $("toast").textContent = "", 3000);
}
// A button that opens a link, or explains how to add it
const linkButton = (url, label) => url
  ? `<a class="more" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<button class="more" data-missing="${label}">${label}</button>`;

/* ========= BUILD THE SECTIONS ========= */
$("skillList").innerHTML = Object.entries(skills).map(([group, list]) =>
  list.map(s => `<article class="tile"><h3>${s}</h3><small>${group}</small></article>`).join("")).join("");

function showAchievements(category) {
  $("achList").innerHTML = achievements
    .filter(a => category === "All" || a.cat === category)
    .map(a => `<article class="card">${picture(a.image, "Certificate or proof")}<small>${a.cat}, ${a.date}</small>
      <h3>${a.title}</h3><p>Sample: ${a.text}</p>${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">View proof</a>` : ""}</article>`).join("");
}
$("filters").innerHTML = ["All", ...achievements.map(a => a.cat)]
  .map(c => `<button class="btn ghost" data-filter="${c}">${c}</button>`).join("");
showAchievements("All");

$("projList").innerHTML = projects.map(p => `<article class="card">${picture(p.image, p.title + " preview")}
  <h3>${p.title}</h3><p>${p.text}</p><small>${p.tech}</small>
  <div class="row">${linkButton(p.repo, "GitHub")}${linkButton(p.demo, "Live demo")}</div></article>`).join("");

$("certList").innerHTML = certificates.map((c, i) => `<article class="card"><h3>${c.title}</h3><p>${c.org}</p><small>${c.date}</small>
  <div class="row"><button class="btn" data-cert="${i}">View certificate</button></div></article>`).join("");

$("actList").innerHTML = activities.map(a => `<li><h3>${a}</h3><p>[Date]. Add the event name and what you did, or delete this entry.</p></li>`).join("");

$("photo").src = photoPath || placeholder("Your photo", 400, 500);

document.querySelectorAll("[data-link]").forEach(a => {
  const key = a.dataset.link, value = links[key];
  if (value) {
    a.href = key === "email" ? "mailto:" + value : value;
    if (key === "email") a.textContent = value;
  } else {
    a.addEventListener("click", e => { e.preventDefault(); toast(`Add your ${key} in js/script.js`); });
  }
});

/* ========= CLICKS ========= */
document.addEventListener("click", e => {
  const { filter, cert, missing } = e.target.dataset;
  if (filter) showAchievements(filter);
  if (missing) toast(`${missing} link not added yet`);
  if (cert !== undefined) {
    const c = certificates[cert];
    $("previewTitle").textContent = c.title;
    $("previewImg").src = c.image || placeholder("Certificate preview", 460, 300);
    $("previewImg").alt = c.title;
    $("preview").showModal();
  }
});
$("close").onclick = () => $("preview").close();

$("resume").onclick = () => {
  if (!resumePath) return toast("Resume not added yet");
  const a = document.createElement("a");
  a.href = resumePath;
  a.download = "";
  a.click();
};

// Hamburger menu
function setMenu(open) {
  $("links").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
}
$("menu").onclick = () => setMenu(!$("links").classList.contains("open"));
$("links").onclick = () => setMenu(false);

// Dark / light mode
$("theme").onclick = () => document.body.classList.toggle("dark");

// Back to top and active navigation link
$("top").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
function onScroll() {
  $("top").classList.toggle("show", scrollY > 500);
  let current = "home";
  document.querySelectorAll("main section").forEach(s => { if (s.getBoundingClientRect().top < 150) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll("#links a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll);
onScroll();

// Reveal sections as you scroll
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add("visible");
}), { threshold: 0.05 });
document.querySelectorAll("main section h2, .grid, .timeline").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

// Typing animation
const words = ["Python", "C programming", "web design", "problem solving"];
let word = 0, length = 0, step = 1;
function type() {
  $("typed").textContent = words[word].slice(0, length);
  if (length === words[word].length) step = -1;
  if (length === 0 && step === -1) { step = 1; word = (word + 1) % words.length; }
  length += step;
  setTimeout(type, length > words[word].length - 1 ? 900 : 90);
}
type();

// Contact form validation (no server: opens the visitor's email app)
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  let error = "";
  if (Object.values(data).some(v => !v.trim())) error = "Please fill in every field.";
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) error = "Please enter a valid email address.";
  else if (!links.email) error = "Your details are valid, but no receiving email is set yet. Nothing was sent.";
  $("status").textContent = error || "Opening your email app. Press send there.";
  if (!error) location.href = `mailto:${links.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")")}`;
});
