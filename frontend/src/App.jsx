
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [college, setCollege] = useState("");
  const [status, setStatus] = useState("pending");

  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // GET - Fetch all tasks
  const getTasks = async () => {
    try {
      setError("");

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to fetch tasks");
      }

      const data = await response.json();
      setTasks(data);

    } catch (err) {
      setError("Cannot connect to server. Check whether your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  // Clear form
  const clearForm = () => {
    setTitle("");
    setCollege("");
    setStatus("pending");
    setEditId(null);
  };

  // POST - Add new task
  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim() || !college.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          college: college.trim(),
          status
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add task");
      }

      clearForm();
      await getTasks();

    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // PUT - Update task
  const updateTask = async (e) => {
    e.preventDefault();

    if (!title.trim() || !college.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          college: college.trim(),
          status
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task");
      }

      clearForm();
      await getTasks();

    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE - Delete task
  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      if (editId === id) {
        clearForm();
      }

      await getTasks();

    } catch (err) {
      alert(err.message);
    }
  };

  // Select task for editing
  const handleEdit = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setCollege(task.college);
    setStatus(task.status);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" || task.status === filter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.college.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Dashboard statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const completionRate = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">T</div>
          <span>TaskFlow</span>
        </div>

        <div className="side-section">
          <p className="side-heading">MENU</p>

          <div className="side-link active">
            <span>▦</span>
            Dashboard
          </div>

          <div
            className="side-link"
            onClick={() => {
              setFilter("all");
              document.getElementById("task-list")?.scrollIntoView({
                behavior: "smooth"
              });
            }}
          >
            <span>☷</span>
            All Tasks
          </div>

          <div
            className="side-link"
            onClick={() => setFilter("pending")}
          >
            <span>◷</span>
            Pending
          </div>

          <div
            className="side-link"
            onClick={() => setFilter("completed")}
          >
            <span>✓</span>
            Completed
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Student</strong>
              <p>My Workspace</p>
            </div>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main">

        {/* Header */}
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h1>My Dashboard</h1>
            <p className="subtitle">
              Organize your tasks. Stay productive.
            </p>
          </div>

          <div className="date-label">
            <span>✦</span> Stay focused today
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tasks</span>
              <div className="stat-icon purple">▦</div>
            </div>
            <h2>{totalTasks}</h2>
            <p>All your tasks</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{completedTasks}</h2>
            <p>Successfully finished</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <div className="stat-icon orange">◷</div>
            </div>
            <h2>{pendingTasks}</h2>
            <p>Waiting to be done</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completion Rate</span>
              <div className="stat-icon blue">↗</div>
            </div>
            <h2>{completionRate}%</h2>
            <p>Overall progress</p>
          </div>

        </section>

        {/* Progress */}
        <section className="progress-card">
          <div className="progress-info">
            <div>
              <h3>Your Progress</h3>
              <p>Keep going! Every completed task counts.</p>
            </div>
            <strong>{completionRate}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </section>

        {/* Add / Edit Task */}
        <section className="form-card">

          <div className="section-title">
            <div>
              <h2>{editId ? "Edit Task" : "Create New Task"}</h2>
              <p>
                {editId
                  ? "Update your task details below."
                  : "Add a new task to your workspace."}
              </p>
            </div>

            {editId && (
              <button className="cancel-btn" onClick={clearForm}>
                Cancel Editing
              </button>
            )}
          </div>

          <form onSubmit={editId ? updateTask : addTask}>

            <div className="form-grid">

              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  placeholder="e.g. Learn React"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>College / Institution</label>
                <input
                  type="text"
                  placeholder="e.g. Sri Eshwar"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Task Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

            </div>

            <button
              className="submit-btn"
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Please wait..."
                : editId
                  ? "Save Changes"
                  : "+ Add New Task"}
            </button>

          </form>
        </section>

        {/* Task List */}
        <section className="tasks-section" id="task-list">

          <div className="section-title task-heading">
            <div>
              <h2>Your Tasks</h2>
              <p>Manage and track all your activities.</p>
            </div>

            <span className="task-count">
              {filteredTasks.length} Tasks
            </span>
          </div>

          {/* Search and Filter */}
          <div className="toolbar">

            <input
              className="search-input"
              type="text"
              placeholder="Search tasks or colleges..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filter-buttons">
              {["all", "pending", "completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "filter-btn selected" : "filter-btn"}
                  onClick={() => setFilter(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

          </div>

          {/* Loading */}
          {loading && (
            <div className="empty-state">
              Loading your tasks...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="empty-state error">
              {error}
              <button className="retry-btn" onClick={getTasks}>
                Try Again
              </button>
            </div>
          )}

          {/* Task Cards */}
          {!loading && !error && (

            <div className="task-grid">

              {filteredTasks.length === 0 ? (

                <div className="empty-state">
                  <div className="empty-icon">☷</div>
                  <h3>No tasks found</h3>
                  <p>Add a new task or change your search.</p>
                </div>

              ) : (

                filteredTasks.map((task) => (

                  <div className="task-card" key={task.id}>

                    <div className="task-card-top">
                      <span className="task-id">
                        TASK #{task.id}
                      </span>

                      <span
                        className={
                          task.status === "completed"
                            ? "status completed"
                            : "status pending"
                        }
                      >
                        {task.status}
                      </span>
                    </div>

                    <h3>{task.title}</h3>

                    <p className="college-name">
                      <span>⌂</span> {task.college}
                    </p>

                    <div className="task-card-footer">

                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(task)}
                      >
                        ✎ Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteTask(task.id)}
                      >
                        ✕ Delete
                      </button>

                    </div>

                  </div>

                ))

              )}

            </div>

          )}

        </section>

        <footer>
          TaskFlow © 2026 | Built with React & Express
        </footer>

      </main>

    </div>
  );
}

export default App;
