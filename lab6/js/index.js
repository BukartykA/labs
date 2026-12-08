document.addEventListener("DOMContentLoaded", () => {
  const taskForm = document.getElementById("task-form");
  const taskList = document.getElementById("task-list");
  const taskTemplate = document.getElementById("task-template");
  const taskCounter = document.getElementById("task-counter");
  const formHeading = document.getElementById("form-heading");
  const submitBtn = document.getElementById("submit-btn");
  const cancelBtn = document.getElementById("cancel-btn");

  let isEditing = false;
  let currentEditedElement = null;

  // Оновлення лічильника завдань
  function updateCounter() {
    const count = taskList.querySelectorAll(".task-card").length;
    taskCounter.textContent = `Всього: ${count}`;
  }

  // Налаштування стилю бейджа пріоритету
  function applyPriorityStyle(badgeElement, priority) {
    badgeElement.textContent = priority;
    badgeElement.classList.remove("task-card__priority--high", "task-card__priority--low");

    if (priority === "Високий") {
      badgeElement.classList.add("task-card__priority--high");
    } else if (priority === "Низький") {
      badgeElement.classList.add("task-card__priority--low");
    }
  }

  // Створення нової картки через <template>
  function createTaskCard(taskData) {
    const clone = taskTemplate.content.cloneNode(true);
    const card = clone.querySelector(".task-card");
    const titleEl = clone.querySelector(".task-card__title");
    const descEl = clone.querySelector(".task-card__desc");
    const priorityEl = clone.querySelector(".task-card__priority");

    titleEl.textContent = taskData.title;
    descEl.textContent = taskData.description || "Без опису";
    applyPriorityStyle(priorityEl, taskData.priority);

    taskList.appendChild(card);
    updateCounter();
  }

  // Скидання режиму редагування
  function resetFormMode() {
    isEditing = false;
    currentEditedElement = null;
    taskForm.reset();
    formHeading.textContent = "Нове завдання";
    submitBtn.textContent = "Додати завдання";
    cancelBtn.classList.add("hidden");
  }

  // Обробка відправки форми (створення або редагування)
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(taskForm);
    const taskData = {
      title: formData.get("title").trim(),
      description: formData.get("description").trim(),
      priority: formData.get("priority")
    };

    if (!taskData.title) return;

    // Завдання 3.6: оновлення вмісту редагованої картки
    if (isEditing && currentEditedElement) {
      const titleEl = currentEditedElement.querySelector(".task-card__title");
      const descEl = currentEditedElement.querySelector(".task-card__desc");
      const priorityEl = currentEditedElement.querySelector(".task-card__priority");

      titleEl.textContent = taskData.title;
      descEl.textContent = taskData.description || "Без опису";
      applyPriorityStyle(priorityEl, taskData.priority);

      resetFormMode();
      return;
    }

    createTaskCard(taskData);
    taskForm.reset();
  });

  // Скасування редагування
  cancelBtn.addEventListener("click", () => {
    resetFormMode();
  });

  // Делегування подій кліку на контейнері списку завдань
  taskList.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-action]");
    if (!actionBtn) return;

    const card = actionBtn.closest(".task-card");
    const action = actionBtn.dataset.action;

    if (action === "toggle") {
      card.classList.toggle("task-card--completed");
    } else if (action === "edit") {
      isEditing = true;
      currentEditedElement = card;

      const currentTitle = card.querySelector(".task-card__title").textContent;
      const currentDesc = card.querySelector(".task-card__desc").textContent;
      const currentPriority = card.querySelector(".task-card__priority").textContent;

      taskForm.elements.title.value = currentTitle;
      taskForm.elements.description.value = currentDesc === "Без опису" ? "" : currentDesc;
      taskForm.elements.priority.value = currentPriority;

      formHeading.textContent = "Редагування завдання";
      submitBtn.textContent = "Зберегти зміни";
      cancelBtn.classList.remove("hidden");
      taskForm.scrollIntoView({ behavior: "smooth" });
    } else if (action === "delete") {
      const isConfirmed = confirm("Ви дійсно бажаєте видалити це завдання?");
      if (isConfirmed) {
        if (currentEditedElement === card) {
          resetFormMode();
        }
        card.remove();
        updateCounter();
      }
    }
  });

  // Тестові початкові завдання для демонстрації роботи
  createTaskCard({
    title: "Підготувати структуру HTML та SVG-спрайт",
    description: "Створити index.html із тегом template та підключити sprite.svg",
    priority: "Високий"
  });
  createTaskCard({
    title: "Реалізувати редагування карток у DOM",
    description: "Оновити textContent елементів BEM у блоці if (isEditing && currentEditedElement)",
    priority: "Середній"
  });
});