const STORAGE_KEY = "todos";

const form = document.querySelector("#new-todo");
const input = document.querySelector("#task");
const dueInput = document.querySelector("#due");
const list = document.querySelector("#todos");
const empty = document.querySelector("#empty");
const count = document.querySelector("#count");

let todos = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDue(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isOverdue(todo) {
  return Boolean(todo.due) && !todo.done && todo.due < todayISO();
}

function render() {
  list.replaceChildren();

  for (const todo of todos) {
    const item = document.createElement("li");
    if (todo.done) item.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.setAttribute("aria-label", todo.text);

    const label = document.createElement("span");
    label.className = "text";
    label.textContent = todo.text;

    const body = document.createElement("div");
    body.className = "body";
    body.append(label);

    if (todo.due) {
      const due = document.createElement("time");
      due.dateTime = todo.due;
      due.className = "due";
      due.textContent = isOverdue(todo)
        ? `${formatDue(todo.due)}, overdue`
        : formatDue(todo.due);
      body.append(due);
      if (isOverdue(todo)) item.classList.add("overdue");
    }

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${todo.text}`);

    checkbox.addEventListener("change", () => {
      todo.done = checkbox.checked;
      save();
      render();
    });

    remove.addEventListener("click", () => {
      todos = todos.filter((item) => item.id !== todo.id);
      save();
      render();
    });

    item.append(checkbox, body, remove);
    list.append(item);
  }

  const left = todos.filter((todo) => !todo.done).length;
  count.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;
  empty.hidden = todos.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const due = /^\d{4}-\d{2}-\d{2}$/.test(dueInput.value) ? dueInput.value : null;
  todos.push({
    id: crypto.randomUUID(),
    text,
    due,
    done: false,
  });
  input.value = "";
  dueInput.value = "";
  save();
  render();
  input.focus();
});

render();
