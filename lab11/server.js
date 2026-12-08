const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");
const { todos } = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Налаштування OpenAPI
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TodoItem API",
      version: "1.0.0",
      description: "REST API для роботи із завданнями"
    },
    servers: [
      {
        url: process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`,
        description: process.env.RENDER_EXTERNAL_URL ? "Render" : "Локальний сервер"
      }
    ],
    components: {
      schemas: {
        TodoItem: {
          type: "object",
          properties: {
            id: { type: "string", example: "1" },
            userId: { type: "integer", example: 2 },
            title: { type: "string", example: "Вивчити Express.js" },
            description: { type: "string" },
            tag: { type: "string" },
            deadline: { type: "string", example: "2026-12-20" },
            createdAt: { type: "integer", example: 1796200000 },
            isDone: { type: "boolean", example: false }
          }
        },
        TodoItemInput: {
          type: "object",
          required: ["userId", "title"],
          properties: {
            userId: { type: "integer", example: 2 },
            title: { type: "string", example: "Нове завдання" },
            description: { type: "string" },
            tag: { type: "string" },
            deadline: { type: "string", example: "2026-12-20" },
            isDone: { type: "boolean", example: false }
          }
        }
      }
    }
  },
  apis: [path.join(__dirname, "server.js")],
  failOnErrors: true
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Інтерактивна документація
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Логування HTTP-запитів
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Todo API працює. Документація: /api-docs");
});

/**
 * @openapi
 * /api/v1/todoItem:
 *   get:
 *     tags: [TodoItem]
 *     summary: Отримати всі завдання
 *     responses:
 *       '200':
 *         description: Список завдань успішно отримано
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TodoItem'
 */
app.get("/api/v1/todoItem", (req, res) => {
  res.status(200).json(todos);
});

/**
 * @openapi
 * /api/v1/todoItem/{id}:
 *   get:
 *     tags: [TodoItem]
 *     summary: Отримати завдання за ідентифікатором
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Ідентифікатор завдання
 *     responses:
 *       '200':
 *         description: Завдання знайдено
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TodoItem'
 *       '404':
 *         description: Завдання не знайдено
 */
app.get("/api/v1/todoItem/:id", (req, res) => {
  const todo = todos.find(item => item.id === req.params.id);
  if (!todo) {
    return res.status(404).json({
      message: "Завдання не знайдено"
    });
  }
  res.status(200).json(todo);
});

let nextId = Math.max(0, ...todos.map(todo => Number(todo.id) || 0)) + 1;

/**
 * @openapi
 * /api/v1/todoItem:
 *   post:
 *     tags: [TodoItem]
 *     summary: Створити нове завдання
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TodoItemInput'
 *     responses:
 *       '201':
 *         description: Завдання створено
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TodoItem'
 *       '400':
 *         description: Некоректні або відсутні обов’язкові поля
 */
app.post("/api/v1/todoItem", (req, res) => {
  const { userId, title, description, tag, deadline, isDone } = req.body;

  if (!Number.isInteger(Number(userId)) || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Поля userId та title є обов'язковими"
    });
  }

  const newTodo = {
    id: String(nextId++),
    userId: Number(userId),
    title: title.trim(),
    description: typeof description === "string" ? description : "",
    tag: typeof tag === "string" ? tag : "",
    deadline: typeof deadline === "string" ? deadline : "",
    createdAt: Math.floor(Date.now() / 1000),
    isDone: typeof isDone === "boolean" ? isDone : false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

/**
 * @openapi
 * /api/v1/todoItem/{id}:
 *   put:
 *     tags: [TodoItem]
 *     summary: Повністю оновити завдання
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TodoItemInput'
 *     responses:
 *       '200':
 *         description: Завдання оновлено
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TodoItem'
 *       '400':
 *         description: Некоректні вхідні дані
 *       '404':
 *         description: Завдання не знайдено
 */
app.put("/api/v1/todoItem/:id", (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(todo => todo.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Завдання не знайдено"
    });
  }

  const { userId, title, description, tag, deadline, isDone } = req.body;

  if (!Number.isInteger(Number(userId)) || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Поля userId та title є обов'язковими"
    });
  }

  const updatedTodo = {
    id: todos[index].id,
    userId: Number(userId),
    title: title.trim(),
    description: typeof description === "string" ? description : "",
    tag: typeof tag === "string" ? tag : "",
    deadline: typeof deadline === "string" ? deadline : "",
    createdAt: todos[index].createdAt,
    isDone: typeof isDone === "boolean" ? isDone : false
  };

  todos[index] = updatedTodo;
  res.status(200).json(updatedTodo);
});

/**
 * @openapi
 * /api/v1/todoItem/{id}:
 *   delete:
 *     tags: [TodoItem]
 *     summary: Видалити завдання
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '204':
 *         description: Завдання успішно видалено
 *       '404':
 *         description: Завдання не знайдено
 */
app.delete("/api/v1/todoItem/:id", (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(todo => todo.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Завдання не знайдено"
    });
  }

  todos.splice(index, 1);
  res.status(204).send();
});

// Обробка невідомих маршрутів
app.use((req, res) => {
  res.status(404).json({
    message: "Маршрут не знайдено"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});