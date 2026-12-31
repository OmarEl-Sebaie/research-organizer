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
    li.innerHTML = `
      <a href="research.html?id=${index}">
        ${r.title}
      </a>
    `;
    list.appendChild(li);
  });
}

addBtn.onclick = function () {
  const title = prompt("Research title:");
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
