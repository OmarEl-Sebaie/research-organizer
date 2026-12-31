const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) window.location.href = "index.html";

document.getElementById("welcome").innerText = `Welcome, ${user.name}`;

const list = document.getElementById("researchList");
const addBtn = document.getElementById("addResearch");

const key = `researches_${user.email}`;
let researches = JSON.parse(localStorage.getItem(key)) || [];

function renderResearches() {
  list.innerHTML = "";
  researches.forEach((r, index) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = `research.html?id=${index}`;
    link.textContent = r.title; // textContent never runs HTML

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "small-btn danger";
    delBtn.onclick = () => {
      if (!confirm(`Delete "${r.title}" and all its tasks and references?`)) return;
      researches.splice(index, 1);
      localStorage.setItem(key, JSON.stringify(researches));
      renderResearches();
    };

    li.append(link, delBtn);
    list.appendChild(li);
  });
}

addBtn.onclick = function () {
  const title = prompt("Research title:")?.trim();
  if (!title) return;

  researches.push({
    title,
    references: [],
    todos: [],
    progress: 0,
  });

  localStorage.setItem(key, JSON.stringify(researches));
  renderResearches();
};

document.getElementById("logout").onclick = function () {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
};

renderResearches();
