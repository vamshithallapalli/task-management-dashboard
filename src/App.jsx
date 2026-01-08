import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  // ---------------- MOCK API ----------------
  useEffect(() => {
    setTimeout(() => {
      setTasks([
        { id: 1, title: "Learn React", status: "Pending" },
        { id: 2, title: "Build Task Dashboard", status: "Completed" },
      ]);
    }, 500);
  }, []);

  // ---------------- TASK ACTIONS ----------------
  const addTask = () => {
    if (!title.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title, status: "Pending" },
    ]);
    setTitle("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "Pending" ? "Completed" : "Pending",
            }
          : task
      )
    );
  };

  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  // ---------------- FILTER + SEARCH ----------------
  const visibleTasks = tasks
    .filter(task =>
      filter === "all" ? true : task.status === filter
    )
    .filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  // ---------------- UI ----------------
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white p-4 transition-all">
        <div className="max-w-xl mx-auto space-y-4">

          {/* Theme Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="border px-4 py-2 rounded"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>

          {/* Add Task */}
          <div className="flex gap-2">
            <input
              className="border p-2 flex-1 text-black"
              placeholder="Enter task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button
              onClick={addTask}
              className="bg-blue-500 text-white px-4 rounded"
            >
              Add
            </button>
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border p-2 text-black"
            >
              <option value="all">All</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>

            <input
              className="border p-2 flex-1 text-black"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Task List */}
          {visibleTasks.length === 0 && (
            <p className="text-center text-gray-400">
              No tasks found
            </p>
          )}

          {visibleTasks.map(task => (
            <TaskRow
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              toggleStatus={toggleStatus}
              editTask={editTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- TASK ROW ----------------
function TaskRow({ task, deleteTask, toggleStatus, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  return (
    <div className="flex justify-between items-center border p-3 rounded bg-white dark:bg-gray-800">
      {isEditing ? (
        <input
          className="border p-1 flex-1 mr-2 text-black"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
        />
      ) : (
        <span
          className={
            task.status === "Completed" ? "line-through" : ""
          }
        >
          {task.title}
        </span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={() => {
              editTask(task.id, editTitle);
              setIsEditing(false);
            }}
          >
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}

        <button onClick={() => toggleStatus(task.id)}>
          {task.status}
        </button>

        <button onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default App;
