const STORAGE_KEY = "todos";

const form = document.querySelector("#new-todo");
const input = document.querySelector("#task");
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

    item.append(checkbox, label, remove);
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

  todos.push({
    id: crypto.randomUUID(),
    text,
    done: false,
  });
  input.value = "";
  save();
  render();
  input.focus();
});

render();
