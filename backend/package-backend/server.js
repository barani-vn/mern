
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5174",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

// Task array
let tasks = [
  {
    id: 1,
    title: "Learn react",
    status: "pending",
    college: "Sri Eshwar"
  },
  {
    id: 2,
    title: "Learn express",
    status: "completed",
    college: "sri krishana"
  },
  {
    id: 3,
    title: "learn mern",
    status: "completed",
    college: "psg"
  }
];

// GET - Fetch all tasks and fetch task by ID
function get() {

  // Get all tasks
  app.get("/api/tasks", (req, res) => {
    res.status(200).json(tasks);
  });

  // Get task by ID
  app.get("/api/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const task = tasks.find((item) => item.id === id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  });
}

// POST - Create a new task
function post() {

  app.post("/api/tasks", (req, res) => {

    const { title, status, college } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Valid task title is required"
      });
    }

    if (!college || typeof college !== "string" || !college.trim()) {
      return res.status(400).json({
        message: "Valid task college is required"
      });
    }

    const newTask = {
      id: tasks.length
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1,
      title: title.trim(),
      status: status || "pending",
      college: college.trim()
    };

    tasks.push(newTask);

    res.status(201).json({
      message: "Task created successfully",
      task: newTask
    });
  });
}

// PUT - Update an existing task
function update() {

  app.put("/api/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const { title, status, college } = req.body;

    const existingTask = tasks.find((task) => task.id === id);

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    if (
      typeof title !== "string" ||
      typeof college !== "string" ||
      !title.trim() ||
      !college.trim() ||
      !["pending", "completed"].includes(status)
    ) {
      return res.status(400).json({
        message: "Valid title, college, and status are required"
      });
    }

    existingTask.title = title.trim();
    existingTask.status = status;
    existingTask.college = college.trim();

    res.status(200).json({
      message: "Task updated successfully",
      task: existingTask
    });
  });
}

// DELETE - Delete a task
function deletef() {

  app.delete("/api/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const existingTask = tasks.find((task) => task.id === id);

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    tasks = tasks.filter((task) => task.id !== id);

    res.status(200).json({
      message: "Task deleted successfully"
    });
  });
}

// Register all routes
get();
post();
update();
deletef();

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
