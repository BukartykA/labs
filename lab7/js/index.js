const API_URL = "https://69b11abdadac80b427c3fff2.mockapi.io/api/v1/todoItem";

// Впишіть номер за журналом
const USER_ID = 2;

document.addEventListener("DOMContentLoaded", () => {
  const mainHeader = document.getElementById("mainHeader");
  if (mainHeader) mainHeader.textContent += ` - Студент #${USER_ID}`;

  const form = document.getElementById("todoForm");
  const list = document.getElementById("todoList");
  const template = document.getElementById("task-template");
  const submitBtn = form.querySelector('button[type="submit"]');
  const loadingIndicator = document.getElementById("loadingIndicator");

  let isEditing = false;
  let currentEditId = null;

  async function fetchTodos() {
    loadingIndicator.style.display = "block";
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Помилка завантаження");
      const data = await response.json();

      list.innerHTML = "";
      data.forEach((task) => addTaskToDOM(task, true));
    } catch (error) {
      console.error(error);
      alert("Не вдалося завантажити завдання з сервера.");
    } finally {
      loadingIndicator.style.display = "none";
    }
  }

  function formatDate(timestamp) {
    if (!timestamp) return "Невідомо";
    const date = new Date(Number(timestamp) * 1000);
    return isNaN(date.getTime()) ? timestamp : date.toLocaleDateString("uk-UA");
  }

  function addTaskToDOM(task, append = false) {
    const fragment = template.content.cloneNode(true);
    const el = fragment.querySelector(".task-card");

    el.dataset.id = task.id;

    if (task.isDone) el.classList.add("task-card--done");

    el.querySelector(".task-card__id").textContent = task.id;
    el.querySelector(".task-card__userid").textContent = task.userId;
    el.querySelector(".task-card__title").textContent = task.title;
    el.querySelector(".task-card__tag").textContent = task.tag;
    el.querySelector(".task-card__desc").textContent = task.description;
    el.querySelector(".task-card__deadline").textContent =
      task.deadline || "Без дати";
    el.querySelector(".task-card__created").textContent = formatDate(
      task.createdAt,
    );

    if (task.isDone) {
      el.querySelector(".task-card__status").textContent = `✅ Виконано`;
      el.querySelector(".btn--complete").style.opacity = "0.5";
    }

    if (append) list.appendChild(el);
    else list.prepend(el);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    const taskData = {
      userId: USER_ID,
      title: formData.get("title"),
      description: formData.get("description"),
      tag: formData.get("tag"),
      deadline: formData.get("deadline"),
      createdAt: isEditing ? undefined : Math.floor(Date.now() / 1000),
      isDone: false,
    };

    submitBtn.disabled = true;

    if (isEditing && currentEditId) {
      // alert("Завдання 2 - збереження змін (PUT)");
      try {
        const response = await fetch(`${API_URL}/${currentEditId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        });

        if (!response.ok) throw new Error("Помилка оновлення запису");

        await fetchTodos();