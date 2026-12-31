const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) window.location.href = "index.html";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const key = `researches_${user.email}`;
let researches = JSON.parse(localStorage.getItem(key)) || [];
let research = researches[id];

if (!research) window.location.replace("dashboard.html");

document.getElementById("researchTitle").innerText = research.title;

const todoList = document.getElementById("todoList");
const todoInput = document.getElementById("todoInput");

const refList = document.getElementById("refList");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function renderTodos() {
  todoList.innerHTML = "";

  research.todos.forEach((t, index) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.done;

    checkbox.onchange = () => {
      t.done = checkbox.checked;
      save();
    };

    const text = document.createElement("span");
    text.innerText = t.text;
    text.className = "todo-text";
    if (t.done) text.classList.add("done");

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "small-btn";
    editBtn.onclick = () => {
      const newText = prompt("Edit task:", t.text);
      if (newText?.trim()) {
        t.text = newText.trim();
        save();
      }
    };

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "small-btn danger";
    delBtn.onclick = () => {
      research.todos.splice(index, 1);
      save();
    };

    const left = document.createElement("div");
    left.className = "todo-left";
    left.append(checkbox, text);

    const right = document.createElement("div");
    right.className = "todo-right";
    right.append(editBtn, delBtn);

    li.append(left, right);
    todoList.appendChild(li);
  });
}

document.getElementById("addTodo").onclick = () => {
  if (!todoInput.value.trim()) return;
  research.todos.push({ text: todoInput.value.trim(), done: false });
  todoInput.value = "";
  save();
};

// Basic web-source format. The author name is used exactly as typed.
function formatRef(ref, number) {
  if (ref.style === "apa") {
    const link = ref.link ? ` ${ref.link}` : "";
    return `${ref.author} (${ref.year}). ${ref.title}.${link}`;
  }
  const link = ref.link ? ` [Online]. Available: ${ref.link}` : "";
  return `[${number}] ${ref.author}, "${ref.title}," ${ref.year}.${link}`;
}

function renderRefs() {
  refList.innerHTML = "";

  research.references.forEach((ref, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.innerText = formatRef(ref, index + 1);

    const copyBtn = document.createElement("button");
    copyBtn.innerText = "Copy";
    copyBtn.className = "small-btn";
    copyBtn.onclick = async () => {
      await navigator.clipboard.writeText(text.innerText);
      copyBtn.innerText = "Copied";
    };

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "small-btn danger";
    delBtn.onclick = () => {
      research.references.splice(index, 1);
      save();
    };

    li.append(text, copyBtn, delBtn);
    refList.appendChild(li);
  });
}

document.getElementById("addRef").onclick = () => {
  const yearValue = year.value.trim();
  const currentYear = new Date().getFullYear();

  if (!author.value.trim() || !title.value.trim()) {
    alert("Author and Title are required");
    return;
  }

  if (
    !yearValue ||
    yearValue.length !== 4 ||
    isNaN(yearValue) ||
    yearValue < 1900 ||
    yearValue > currentYear
  ) {
    alert("Please enter a valid year (e.g. 2023)");
    return;
  }

  const ref = {
    author: author.value.trim(),
    year: yearValue,
    title: title.value.trim(),
    link: link.value.trim(),
    style: style.value,
  };

  research.references.push(ref);

  author.value = year.value = title.value = link.value = "";
  save();
};

function updateProgress() {
  const total = research.todos.length;
  const done = research.todos.filter((t) => t.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  progressBar.value = percent;
  progressText.innerText = percent + "%";
}

function save() {
  researches[id] = research;
  localStorage.setItem(key, JSON.stringify(researches));
  renderTodos();
  renderRefs();
  updateProgress();
}

renderTodos();
renderRefs();
updateProgress();
