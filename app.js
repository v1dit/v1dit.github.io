const experience = [
  {
    company: "Astera Labs",
    title: "AI Solutions Intern",
    date: "Jan 2027 – Present",
  },
  {
    company: "JPMorgan",
    title: "Software Engineer (via DS3 Consulting at UCSD)",
    date: "Oct 2026 – Dec 2026",
  },
  {
    company: "PhrasIQ",
    title: "Software Engineering Intern",
    date: "Jul 2026 – Dec 2026",
  },
  {
    company: "Circuit Launch",
    title: "Full-Stack Engineering Intern",
    date: "Jun 2026 – Sep 2026",
  },
  {
    company: "Unicage",
    title: "Blockchain Developer",
    date: "Jun 2025 – May 2026",
  },
  {
    company: "Santa Clara University",
    title: "Lead Lab Researcher",
    date: "Jan 2025 – Jun 2026",
  },
  {
    company: "Elytra Robotics",
    title: "Software Engineer Intern",
  },
  {
    company: "Berkeley Lab",
    title: "Data Analyst Intern",
    date: "Jun 2022 – Aug 2023",
  },
];

const projects = [
  {
    name: "Ido",
    description: "Universal agent harness for editable 3D design.",
    stack: "Python · Blender · OpenSCAD",
    url: "https://github.com/v1dit/ido",
  },
  {
    name: "Kiro",
    description: "AI context infrastructure connecting code and organizational knowledge.",
    stack: "Agents · Retrieval · Infrastructure",
    url: "https://github.com/kgarg2468/kiro-nozomio-hack",
  },
  {
    name: "ML Labs",
    description: "Autonomous end-to-end machine learning lab powered by agent swarms.",
    stack: "TypeScript · ML · Multi-agent",
    url: "https://github.com/v1dit/ml-labs",
  },
  {
    name: "ThreadRelay",
    description: "Codex skill that carries active project context into a fresh chat.",
    stack: "Codex · Skills",
    url: "https://github.com/v1dit/threadrelay",
  },
  {
    name: "Signal Meridian",
    description: "Research prototype for backtesting stock-market signals from search interest and online discussion.",
    stack: "Python · Backtesting",
    url: "https://github.com/v1dit/signal-meridian",
  },
  {
    name: "Erevna",
    description: "Autonomous research infrastructure for deep technical investigation.",
    stack: "TypeScript · Research agents",
    url: "https://github.com/v1dit/erevna",
  },
  {
    name: "BlueDocs",
    description: "OceanHacks-winning project for environmental knowledge workflows.",
    stack: "AI · Climate",
    url: "https://github.com/shlawgathon/BlueDocs",
  },
  {
    name: "DriveWatch AI",
    description: "Computer-vision driver safety project and SCU ACM third-place winner.",
    stack: "Python · Computer vision",
    url: "https://github.com/v1dit/AWS2024",
  },
  {
    name: "Aegis",
    description: "Adaptive cyber-defense simulation with reinforcement learning.",
    stack: "Python · RL · Security",
    url: "https://github.com/v1dit/aegis-demo-checkpoints",
  },
  {
    name: "Sportsbet Portfolio",
    description: "Web3 and AI sports-betting clearing and portfolio system.",
    stack: "Solidity · Web3 · AI",
    url: "https://github.com/v1dit/sportsbet-portfolio",
  },
  {
    name: "Networking Agent",
    description: "Automated, personalized professional outreach from end to end.",
    stack: "Python · Agents",
    url: "https://github.com/v1dit/networking-agent",
  },
  {
    name: "Voyagent",
    description: "Early intelligent travel-search prototype.",
    stack: "Python · Travel",
    url: "https://github.com/v1dit/Voyagent",
  },
];

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character]);
}

function projectMarkup(project) {
  return `
    <li>
      <a class="project reactive-link" href="${escapeHtml(project.url)}" target="_blank" rel="noreferrer">
        <span class="project__name">${escapeHtml(project.name)}</span>
        <span class="project__description">${escapeHtml(project.description)}</span>
        <span class="project__stack">${escapeHtml(project.stack)}</span>
        <span class="project__arrow" aria-hidden="true">↗</span>
      </a>
    </li>`;
}

document.querySelector("#experience-list").innerHTML = experience
  .map((role) => `
    <article class="role">
      <h3 class="role__company">${escapeHtml(role.company)}</h3>
      <div class="role__details">
        <p class="role__title">${escapeHtml(role.title)}</p>
        ${role.date ? `<p class="role__date">${escapeHtml(role.date)}</p>` : ""}
      </div>
    </article>`)
  .join("");

const projectTrack = document.querySelector("#project-track");
const previousProject = document.querySelector("#previous-project");
const nextProject = document.querySelector("#next-project");

projectTrack.innerHTML = projects.map(projectMarkup).join("");

function updateProjectControls() {
  const { scrollLeft, clientWidth, scrollWidth } = projectTrack;
  previousProject.setAttribute("aria-disabled", scrollLeft < 1);
  nextProject.setAttribute("aria-disabled", scrollWidth - clientWidth - scrollLeft < 1);
}

function moveProjects(button, direction) {
  if (button.getAttribute("aria-disabled") === "true") return;

  const [firstCard, secondCard] = projectTrack.children;
  const cardStep = secondCard.offsetLeft - firstCard.offsetLeft;
  projectTrack.scrollBy({ left: cardStep * direction });
}

previousProject.addEventListener("click", () => moveProjects(previousProject, -1));
nextProject.addEventListener("click", () => moveProjects(nextProject, 1));
projectTrack.addEventListener("scroll", updateProjectControls, { passive: true });
window.addEventListener("resize", updateProjectControls);
updateProjectControls();

document.querySelector("#year").textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const canvas = document.querySelector("#canvas");
const polyhedron = new BrailleIcosahedron(82, 28, 45, 13, 11.5);
let pointer = { x: window.innerWidth * 0.35, y: window.innerHeight * 0.35 };
let hoveredLink = false;

function renderPolyhedron() {
  canvas.textContent = polyhedron.render();
}

renderPolyhedron();

if (!reducedMotion.matches) {
  window.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
  }, { passive: true });

  document.addEventListener("pointerover", (event) => {
    hoveredLink = Boolean(event.target.closest(".reactive-link"));
  });

  document.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget?.closest?.(".reactive-link")) hoveredLink = false;
  });

  window.setInterval(() => {
    const nx = pointer.x / Math.max(window.innerWidth, 1) - 0.5;
    const ny = pointer.y / Math.max(window.innerHeight, 1) - 0.5;
    const multiplier = hoveredLink ? -5 : 1;
    polyhedron.rotate((0.007 + ny * 0.006) * multiplier, (-0.01 + nx * 0.008) * multiplier);
    renderPolyhedron();
  }, 75);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
