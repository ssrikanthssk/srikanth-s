import { useLayoutEffect, useRef, useState } from "react";

const SKILLS = [
  ["Programming Languages", ["Python", "JavaScript", "HTML5", "CSS3", "SQL", "TypeScript"]],
  ["Frameworks & Libraries", ["React.js", "React Native", "Expo", "Bootstrap", "Streamlit"]],
  ["Backend & Databases", ["Node.js", "Express.js", "REST APIs", "MySQL", "Firebase", "FastAPI", "PostgreSQL"]],
  ["Developer Tools", ["Git", "GitHub", "GitLab", "VS Code", "Postman", "Figma", "Android Studio", "Xcode", "Docker & Compose", "Linux / Ubuntu", "Jupyter Notebook"]],
  ["Core Focus Areas", ["Responsive Web Development", "Mobile Applications", "Python Analytics", "Local AI Assistants"]],
  ["Machine Learning", ["Scikit-learn", "K-Means Clustering", "DBSCAN", "Agglomerative Clustering", "PCA Dimensionality Reduction", "Anomaly Detection", "Feature Scaling", "Model Evaluation"]],
  ["Data Science", ["Pandas", "NumPy", "Exploratory Data Analysis (EDA)", "Data Cleaning & Imputation", "Feature Engineering", "Statistical Analysis", "Data Visualization"]],
  ["AI & Applied Systems", ["Ollama", "Local LLM Integration", "AI-Assisted IoT Workflows", "SGP4 Orbital Propagation"]],
];

const SKILL_LOGOS = {
  "Python": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/python/python-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/javascript/javascript-original.svg",
  "HTML5": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/html5/html5-original.svg",
  "CSS3": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/css3/css3-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/typescript/typescript-original.svg",
  "React.js": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/react/react-original.svg",
  "React Native": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/react/react-original.svg",
  "Expo": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/expo/expo-original.svg",
  "Bootstrap": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/bootstrap/bootstrap-original.svg",
  "Streamlit": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/streamlit/streamlit-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/nodejs/nodejs-original.svg",
  "Express.js": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/express/express-original.svg",
  "MySQL": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/mysql/mysql-original.svg",
  "Firebase": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/firebase/firebase-original.svg",
  "FastAPI": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/fastapi/fastapi-original.svg",
  "PostgreSQL": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/postgresql/postgresql-original.svg",
  "Git": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/git/git-original.svg",
  "GitHub": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/github/github-original.svg",
  "GitLab": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/gitlab/gitlab-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/vscode/vscode-original.svg",
  "Postman": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/postman/postman-original.svg",
  "Figma": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/figma/figma-original.svg",
  "Android Studio": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/androidstudio/androidstudio-original.svg",
  "Xcode": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/xcode/xcode-original.svg",
  "Docker & Compose": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/docker/docker-original.svg",
  "Linux / Ubuntu": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/ubuntu/ubuntu-original.svg",
  "Jupyter Notebook": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/jupyter/jupyter-original.svg",
  "Scikit-learn": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/scikitlearn/scikitlearn-original.svg",
  "Pandas": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/pandas/pandas-original.svg",
  "NumPy": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/numpy/numpy-original.svg",
  "Ollama": "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/ollama/ollama-original.svg"
};

const CATEGORY_ICONS = [
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m8%206-6%206%206%206m8-12%206%206-6%206m-2-15-4%2018%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%224%22%20width%3D%2218%22%20height%3D%2216%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M3%209h18m-12%200v11%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cellipse%20cx%3D%2212%22%20cy%3D%225%22%20rx%3D%228%22%20ry%3D%223%22%2F%3E%3Cpath%20d%3D%22M4%205v14c0%204%2016%204%2016%200V5M4%2012c0%204%2016%204%2016%200%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m14%207%203-3a5%205%200%200%201-6%206l-7%209a2%202%200%200%200%203%203l8-8a5%205%200%200%200%206-7l-3%203z%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%222%22%20y%3D%224%22%20width%3D%2216%22%20height%3D%2212%22%20rx%3D%222%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%229%22%20width%3D%227%22%20height%3D%2213%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M7%2020h5%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M7%206h10m-10%200%205%2012m5-12-5%2012%22%2F%3E%3Ccircle%20cx%3D%225%22%20cy%3D%225%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%225%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2220%22%20r%3D%222%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%203v17h17M8%2016l4-5%204%202%205-7%22%2F%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%226%22%20y%3D%226%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M9%202v4m6-4v4M9%2018v4m6-4v4M2%209h4m-4%206h4m12-6h4m-4%206h4%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%222%22%2F%3E%3C%2Fsvg%3E"
];

const CATEGORY_COLORS = ["#f6d761", "#65d9f7", "#a0dc7d", "#ff8c72", "#e8a6ff", "#85a8ff", "#ffbb71", "#ff8172"];

const css = `
#skills, #skills * { box-sizing: border-box; }
#skills {
  background: #000;
  color: #f7f7f7;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  padding: clamp(3.75rem, 8vw, 6rem) clamp(1rem, 5vw, 4rem) clamp(3rem, 6vw, 5rem);
  text-align: center;
  line-height: 1.5;
}
#skills .skills-header { max-width: 58rem; margin-inline: auto; }
#skills .skills-emblem, #skills .skills-tile {
  display: grid;
  place-items: center;
  border: 1px solid #303034;
  background: #171719;
  border-radius: .8rem;
}
#skills .skills-emblem {
  width: 4.5rem;
  height: 4.5rem;
  margin: 0 auto 1rem;
  color: #ff6c59;
  font-size: 1.8rem;
  font-weight: 700;
}
#skills h2 {
  margin: 0 auto 1.25rem;
  max-width: 23ch;
  font-size: clamp(2rem, 4.35vw, 3.25rem);
  letter-spacing: -.045em;
  line-height: 1.12;
  text-wrap: balance;
}
#skills h2 span { color: #a3a3aa; }
#skills .skills-intro { margin: 0; color: #a3a3aa; font-size: clamp(1rem, 1.45vw, 1.25rem); }
#skills .skills-intro strong { color: #f7f7f7; font-weight: 550; }



#skills .skills-filters {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: .55rem;
  margin: 1.65rem auto 0;
}
#skills .skills-filters button {
  font: inherit;
  font-size: .9rem;
  color: #dedee2;
  background: #171719;
  border: 1px solid #36363b;
  border-radius: .65rem;
  padding: .5rem .85rem;
  cursor: pointer;
}
#skills .skills-filters button[aria-pressed="true"] {
  border-color: #ff8172;
  color: #ffab9f;
  background: #2e1816;
}
#skills .skills-filters button:focus-visible { outline: 2px solid #ff8172; outline-offset: 3px; }


#skills .skills-network {
  --node-size: clamp(3.4rem, 6.5vw, 4.85rem);
  --node-gap: clamp(.45rem, 2.9vw, 2.4rem);
  display: grid;
  grid-template-columns: 4fr auto 3fr;
  justify-content: center;
  align-items: center;
  gap: var(--node-gap);
  max-width: fit-content;
  margin: clamp(2.25rem, 5vw, 4rem) auto 0;
}

#skills .skills-network { position: relative; isolation: isolate; }
#skills .skills-bank, #skills .skills-hub { z-index: 1; }
@media (min-width: 761px) {
  #skills .skills-network > .skills-bank:first-child:not(:has(.skills-node:nth-child(7))) { direction: rtl; }
  #skills .skills-node { direction: ltr; }
}
#skills .skills-wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
}
#skills .skills-wires path {
  fill: none;
  stroke: #60413e;
  stroke-width: 1.2;
  stroke-linejoin: round;
  stroke-linecap: round;
}
@media (prefers-reduced-motion: no-preference) {
  #skills[data-skills-reveal="visible"] .skills-wires path {
    animation: skills-draw .85s cubic-bezier(.25,.6,.35,1) both;
  }
  @keyframes skills-draw {
    from { stroke-dasharray: 1; stroke-dashoffset: 1; }
    to { stroke-dasharray: 1; stroke-dashoffset: 0; }
  }
}


#skills .skills-hub { background: #000; }
#skills .skills-overview {
  --node-size: 4.75rem;
  width: min(100%, 62rem);
  margin: 2.5rem auto 0;
}
#skills .skills-overview[hidden] { display: none; }
#skills .skills-overview .skills-bank {
  grid-template-columns: repeat(auto-fit, var(--node-size));
  grid-template-rows: none;
  justify-content: center;
  gap: .65rem;
}
#skills .skills-overview .skills-node:first-child {
  grid-row: auto;
  align-self: stretch;
}


#skills .skills-grouped { margin-top: clamp(3.5rem, 7vw, 5rem); }
#skills .skills-grouped .skills-bank::after {
  content: attr(aria-label);
  position: absolute;
  bottom: calc(100% + .65rem);
  inset-inline: 0;
  color: #fff;
  font-size: .9rem;
  font-weight: 650;
  text-align: center;
}
#skills .skills-full-stack .skills-databases {
  grid-column: 1 / -1;
  justify-self: center;
  grid-template-columns: repeat(4, var(--node-size));
  grid-template-rows: var(--node-size);
  margin-top: .5rem;
  margin-bottom: 1.5rem;
}
#skills .skills-full-stack .skills-databases::after { bottom: auto; top: calc(100% + .55rem); }
@media (max-width: 760px) {
  #skills .skills-grouped { row-gap: 2.05rem; }
  #skills .skills-full-stack .skills-databases { margin-top: 0; }
}


#skills .skills-grouped:not(.skills-full-stack) > .skills-bank {
  grid-template-columns: repeat(3, var(--node-size));
  grid-template-rows: none;
}
#skills .skills-grouped:not(.skills-full-stack) > .skills-bank:has(.skills-node:nth-child(7)) {
  grid-template-columns: repeat(4, var(--node-size));
}
#skills .skills-grouped:not(.skills-full-stack) > .skills-bank .skills-node:first-child {
  grid-row: auto;
  align-self: stretch;
}

#skills .skills-network[hidden] { display: none; }
#skills .skills-bank {
  display: grid;
  grid-template-columns: repeat(3, var(--node-size));
  gap: var(--node-gap);
  grid-template-rows: repeat(2, var(--node-size));
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}
#skills .skills-network > .skills-bank:first-child:has(.skills-node:nth-child(7)) { grid-template-columns: repeat(4, var(--node-size)); }
#skills .skills-network > .skills-bank:first-child:has(.skills-node:nth-child(7)) .skills-node:first-child {
  grid-row: span 2;
  align-self: center;
}
#skills .skills-node { min-width: 0; position: relative; }
#skills .skills-tile {
  width: var(--node-size);
  aspect-ratio: 1;
  padding: .28rem .16rem;
  grid-template-rows: 1fr auto;
  gap: .15rem;
}

#skills .skills-icon {
  display: grid;
  place-items: center;
  position: relative;
  align-self: center;
  width: clamp(1.5rem, 3.4vw, 2.65rem);
  aspect-ratio: 1;
}
#skills .skills-icon::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--skill-color);
  mask: var(--fallback-icon) center / contain no-repeat;
}
#skills .skills-icon img {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
}
#skills .skills-icon[data-loaded]::before { visibility: hidden; }
#skills .skills-icon[data-loaded] img { opacity: 1; }
#skills .skills-icon-light img { filter: brightness(0) invert(.94); }
#skills .skills-tile small {
  color: #e0e0e5;
  font-size: .65rem;
  line-height: 1.1;
  overflow-wrap: anywhere;
}
#skills .skills-hub {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--node-size);
  aspect-ratio: 1;
  border: 2px solid #ff6c59;
  border-radius: .85rem;
  color: #ff6c59;
  font-size: clamp(1.2rem, 3vw, 2.35rem);
  font-weight: 750;
}
@media (max-width: 760px) {
  #skills .skills-network { grid-template-columns: 1fr; --node-gap: .55rem; justify-items: center; }
  #skills .skills-hub { grid-row: 1; }
  #skills .skills-hub { background: #000; }
}
@media (prefers-reduced-motion: no-preference) {
  #skills[data-skills-reveal="pending"] :is(.skills-header, .skills-network, .skills-overview) {
    opacity: 0;
  }
  #skills[data-skills-reveal="visible"] .skills-header {
    animation: skills-enter 650ms cubic-bezier(.22, 1, .36, 1) both;
  }
  #skills[data-skills-reveal="visible"] :is(.skills-network, .skills-overview) {
    animation: skills-enter 600ms cubic-bezier(.22, 1, .36, 1) both;
  }
  @keyframes skills-enter {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
}
@media (prefers-reduced-motion: no-preference) {
  #skills .skills-tile { transition: border-color .2s, transform .2s; }
  #skills .skills-tile:hover { transform: translateY(-3px); border-color: #ff6c59; }
}

/* Keep the two wider diagrams on a common, evenly spaced grid. */
#skills :is(.skills-full-stack, .skills-data-science) {
  --node-gap: clamp(.75rem, 1.8vw, 1.65rem);
  --hub-gap: clamp(1.65rem, 3.1vw, 3rem);
}
#skills .skills-full-stack > .skills-bank:first-child:has(.skills-node:nth-child(7)) .skills-node:first-child {
  grid-row: auto;
  align-self: stretch;
}
@media (min-width: 761px) {
  #skills :is(.skills-full-stack, .skills-data-science) {
    grid-template-columns: 1fr auto 1fr;
    column-gap: var(--hub-gap);
    row-gap: clamp(1.55rem, 2.5vw, 2.25rem);
  }
  #skills .skills-full-stack > .skills-bank:first-child,
  #skills .skills-data-science > .skills-bank:first-child {
    direction: rtl;
  }
  #skills .skills-full-stack > .skills-bank:not(.skills-databases),
  #skills .skills-grouped.skills-data-science > .skills-bank {
    grid-template-columns: repeat(4, var(--node-size));
    grid-template-rows: repeat(2, var(--node-size));
    row-gap: clamp(1.15rem, 2vw, 1.8rem);
  }
  #skills .skills-full-stack > .skills-bank:nth-child(3) > :nth-child(n+3) {
    grid-row: 2;
  }
  #skills .skills-full-stack > .skills-bank:nth-child(3)::after {
    width: calc(var(--node-size) * 2 + var(--node-gap));
  }
  #skills .skills-grouped.skills-data-science > .skills-bank {
    grid-template-rows: repeat(3, var(--node-size));
  }
  #skills .skills-data-science > .skills-bank:nth-child(3) > :nth-child(n+5) {
    grid-row: 3;
  }
}
@media (max-width: 760px) {
  #skills :is(.skills-full-stack, .skills-data-science) { column-gap: .55rem; --node-gap: .7rem; }
  #skills .skills-full-stack > .skills-bank:first-child,
  #skills .skills-grouped.skills-data-science > .skills-bank {
    grid-template-columns: repeat(4, var(--node-size));
    grid-template-rows: none;
  }
}

@media (min-width: 761px) {
  #skills .skills-full-stack {
    --node-gap: clamp(.85rem, 1.45vw, 1.3rem);
    --hub-gap: clamp(2.2rem, 3.8vw, 3.75rem);
    --bank-width: calc(4 * var(--node-size) + 3 * var(--node-gap));
    grid-template-columns: var(--bank-width) var(--node-size) var(--bank-width);
    row-gap: clamp(2.75rem, 4.5vw, 4rem);
  }
  #skills .skills-full-stack > .skills-bank:first-child {
    justify-self: end;
  }
  #skills .skills-full-stack > .skills-bank:nth-child(3) {
    grid-template-columns: repeat(2, var(--node-size));
    justify-self: start;
  }
}

@media (max-width: 760px) {
  #skills .skills-network.skills-grouped {
    width: min(100%, 21rem);
    max-width: none;
    grid-template-columns: minmax(0, 1fr);
    row-gap: 1.5rem;
    margin-top: 2rem;
  }
  #skills .skills-network.skills-grouped > .skills-bank {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: stretch;
    gap: .55rem;
    width: 100%;
    margin: 0;
    padding: .75rem;
    border: 1px solid #353034;
    border-radius: .9rem;
    background: #0e0d0f;
  }
  #skills .skills-network.skills-grouped > .skills-bank::after {
    position: static;
    order: -1;
    flex: 0 0 100%;
    width: auto;
    margin-bottom: .2rem;
    line-height: 1.3;
  }
  #skills .skills-network.skills-grouped > .skills-bank > .skills-node {
    flex: 0 0 calc((100% - 1.1rem) / 3);
    align-self: stretch;
  }
  #skills .skills-network.skills-grouped .skills-tile {
    width: 100%;
    min-height: 100%;
    padding: .38rem .22rem;
  }
  #skills .skills-network.skills-grouped .skills-tile small {
    font-size: .67rem;
    line-height: 1.2;
  }
  #skills .skills-network.skills-grouped .skills-icon {
    width: clamp(1.45rem, 6vw, 2rem);
  }
  #skills .skills-filters button {
    padding: .42rem .65rem;
    font-size: .85rem;
  }
}
`;

const ALL_SKILLS = SKILLS.flatMap(([, names], index) =>
  names.map((name) => [name, CATEGORY_ICONS[index], CATEGORY_COLORS[index]])
);
const FILTERS = {
  "Full-Stack Development": {
    "Frontend": [
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "React.js",
      "Bootstrap",
      "Responsive Web Development"
    ],
    "Backend": [
      "Node.js",
      "Express.js",
      "REST APIs",
      "FastAPI"
    ],
    "Databases": [
      "MySQL",
      "PostgreSQL",
      "SQL",
      "Firebase"
    ]
  },
  "Mobile Development": {
    "App Development": [
      "React Native",
      "Expo",
      "JavaScript",
      "TypeScript",
      "Mobile Applications"
    ],
    "APIs & Mobile Tools": [
      "REST APIs",
      "Firebase",
      "Android Studio",
      "Xcode",
      "Figma"
    ]
  },
  "Data Science & ML": {
    "Data Science": [
      "Python",
      "SQL",
      "Streamlit",
      "Jupyter Notebook",
      "Python Analytics",
      "Pandas",
      "NumPy",
      "Exploratory Data Analysis (EDA)",
      "Data Cleaning & Imputation",
      "Feature Engineering",
      "Statistical Analysis",
      "Data Visualization"
    ],
    "Machine Learning": [
      "Scikit-learn",
      "K-Means Clustering",
      "DBSCAN",
      "Agglomerative Clustering",
      "PCA Dimensionality Reduction",
      "Anomaly Detection",
      "Feature Scaling",
      "Model Evaluation"
    ]
  },
  "AI & Applied Systems": {
    "Local AI & Integration": [
      "Python",
      "Ollama",
      "Local LLM Integration",
      "Local AI Assistants"
    ],
    "APIs & Applied Systems": [
      "FastAPI",
      "REST APIs",
      "AI-Assisted IoT Workflows",
      "SGP4 Orbital Propagation"
    ]
  },
  "Tools & Deployment": {
    "Development Tools": [
      "VS Code",
      "Postman",
      "Figma",
      "Android Studio",
      "Xcode",
      "Jupyter Notebook"
    ],
    "Version Control & Deployment": [
      "Git",
      "GitHub",
      "GitLab",
      "Docker & Compose",
      "Linux / Ubuntu"
    ]
  }
};

function SkillBank({ tiles, label, className = "" }) {
  return (
    <ul className={("skills-bank " + className).trim()} role="list" aria-label={label}>
      {tiles.map(([name, fallback, color]) => (
        <li className="skills-node" key={name}>
          <div className="skills-tile" style={{ "--skill-color": color }}>
            <span
              className={["GitHub", "Express.js", "Expo", "Ollama"].includes(name) ? "skills-icon skills-icon-light" : "skills-icon"}
              style={{ "--fallback-icon": `url("${fallback}")` }}
              aria-hidden="true"
            >
              {SKILL_LOGOS[name] && (
                <img src={SKILL_LOGOS[name]} alt="" onLoad={(event) => {
                  event.currentTarget.parentElement.setAttribute("data-loaded", "");
                }} />
              )}
            </span>
            <small>{name}</small>
          </div>
        </li>
      ))}
    </ul>
  );
}



function revealSkillsOnView(section) {
  if (!section) return;
  if (typeof IntersectionObserver === "undefined") {
    section.dataset.skillsReveal = "visible";
    return;
  }

  section.dataset.skillsReveal = "pending";
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.dataset.skillsReveal = "visible";
    observer.disconnect();
  });
  observer.observe(section);
  return () => {
    observer.disconnect();
    delete section.dataset.skillsReveal;
  };
}

function connectSkills(diagram) {
  if (!diagram || diagram.hidden) return;
  const wires = diagram.querySelector(".skills-wires");
  const frame = diagram.getBoundingClientRect();
  if (!frame.width || !frame.height) return;

  function bounds(element) {
    const box = element.getBoundingClientRect();
    const left = box.left - frame.left;
    const top = box.top - frame.top;
    return { left, top, right: left + box.width, bottom: top + box.height,
      x: left + box.width / 2, y: top + box.height / 2 };
  }

  const hub = bounds(diagram.querySelector(".skills-hub"));
  const banks = [...diagram.querySelectorAll(".skills-bank")];
  const stacked = getComputedStyle(diagram).gridTemplateColumns.trim().split(/\s+/).length === 1;
  const paths = [];

  function draw(route, delay = 0) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", route);
    path.setAttribute("pathLength", "1");
    path.style.animationDelay = delay + "ms";
    paths.push(path);
  }

  if (stacked) {
    const groups = banks.map(bounds).sort((a, b) => a.top - b.top);
    let previousBottom = hub.bottom;
    groups.forEach((group, index) => {
      draw(`M ${hub.x} ${previousBottom} V ${group.top}`, index * 110);
      previousBottom = group.bottom;
    });
  } else {
    banks.forEach(bank => {
      const rows = skillRows(bank);
      if (bank.classList.contains("skills-databases")) {
        const row = rows[0];
        const sideTiles = banks
          .filter(group => group !== bank)
          .flatMap(group => skillRows(group).flat());
        const clearBelow = Math.max(hub.bottom, ...sideTiles.map(tile => tile.bottom));
        const railY = (clearBelow + Math.min(...row.map(tile => tile.top))) / 2;
        draw(`M ${hub.x} ${hub.bottom} V ${railY}`);
        for (const side of [-1, 1]) {
          const tiles = row.filter(tile => Math.sign(tile.x - hub.x) === side);
          if (!tiles.length) continue;
          const end = side < 0 ? tiles[0].x : tiles.at(-1).x;
          draw(`M ${hub.x} ${railY} H ${end}`, 110);
        }
        row.forEach(tile => draw(`M ${tile.x} ${railY} V ${tile.top}`, 240));
        return;
      }

      const left = bounds(bank).right < hub.x;
      const side = left ? -1 : 1;
      const edge = left ? hub.left : hub.right;
      if (diagram.classList.contains("skills-full-stack")) {
        const nearEdges = rows.map(row => left ? row.at(-1).right : row[0].left);
        const nearEdge = left ? Math.max(...nearEdges) : Math.min(...nearEdges);
        const fork = (edge + nearEdge) / 2;
        draw(`M ${edge} ${hub.y} H ${fork}`);
        rows.forEach(row => {
          const y = row[0].y;
          const far = left ? row[0] : row.at(-1);
          const rise = Math.sign(y - hub.y);
          const radius = Math.min(9, Math.abs(y - hub.y) / 2, Math.abs(nearEdge - fork) / 2);
          draw(`M ${fork} ${hub.y} V ${y - rise * radius} Q ${fork} ${y} ${fork + side * radius} ${y} H ${far.x}`, 120);
        });
        return;
      }
      rows.forEach(row => {
        const near = left ? row.at(-1) : row[0];
        const far = left ? row[0] : row.at(-1);
        const vertical = Math.sign(near.y - hub.y);
        const startY = hub.y + vertical * 8;
        const radius = Math.min(12, Math.abs(near.y - startY) / 2, Math.abs(near.x - edge) / 2);
        const bend = Math.sign(near.y - startY) * radius;
        draw(`M ${edge} ${startY} H ${near.x - side * radius} Q ${near.x} ${startY} ${near.x} ${startY + bend} V ${near.y} H ${far.x}`);
      });
    });
  }

  function skillRows(bank) {
    const tiles = [...bank.querySelectorAll(".skills-tile")].map(bounds);
    tiles.sort((a, b) => a.top - b.top || a.x - b.x);
    const rows = [];
    for (const tile of tiles) {
      const row = rows.at(-1);
      if (row && Math.abs(row[0].top - tile.top) < 1) row.push(tile);
      else rows.push([tile]);
    }
    return rows;
  }

  wires.setAttribute("viewBox", `0 0 ${frame.width} ${frame.height}`);
  wires.replaceChildren(...paths);
}

function observeSkills(diagram) {
  connectSkills(diagram);
  if (!diagram || typeof ResizeObserver === "undefined") return;
  const observer = new ResizeObserver(() => connectSkills(diagram));
  observer.observe(diagram);
  return () => observer.disconnect();
}

export default function Skills() {
  const [filter, setFilter] = useState(Object.keys(FILTERS)[0]);
  const showAll = filter === "All";
  const fullStack = filter === "Full-Stack Development";
  const diagramClass = fullStack ? "skills-full-stack" :
    filter === "Data Science & ML" ? "skills-data-science" : "";
  const groups = Object.entries(FILTERS[filter] ?? {});
  const diagramRef = useRef(null);
  const sectionRef = useRef(null);
  useLayoutEffect(() => revealSkillsOnView(sectionRef.current), []);
  useLayoutEffect(() => observeSkills(diagramRef.current), [filter]);

  function groupBank(index, className) {
    const [label, names] = groups[index];
    const tiles = names.map(name => ALL_SKILLS.find(skill => skill[0] === name));
    return <SkillBank tiles={tiles} label={label} className={className} />;
  }

  return (
    <section ref={sectionRef} id="skills" className="section-block" aria-labelledby="skills-heading">
      <style>{css}</style>
      <header className="skills-header">
        <div className="skills-emblem" aria-hidden="true">&#123; &#125;</div>
        <h2 id="skills-heading">Technical Skills <span>&amp; Focus Areas</span></h2>
        <p className="skills-intro">The tools I use to build <strong>web and mobile applications</strong>, work with databases, and develop Python analytics and local AI projects.</p>
        <div className="skills-filters" role="group" aria-label="Filter skills">
          {["All", ...Object.keys(FILTERS)].map((label) => (
            <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
      </header>
      {showAll ? (
        <div className="skills-overview" aria-label="All skills"><SkillBank tiles={ALL_SKILLS} /></div>
      ) : (
        <div
          className={("skills-network skills-grouped " + diagramClass).trim()}
          ref={diagramRef}
          key={filter}
          aria-label={filter + " skills"}
        >
          {groupBank(0)}
          <div className="skills-hub" aria-hidden="true">&lt;/&gt;</div>
          {groupBank(1)}
          {fullStack && groupBank(2, "skills-databases")}
          <svg className="skills-wires" aria-hidden="true" />
        </div>
      )}
    </section>
  );
}
