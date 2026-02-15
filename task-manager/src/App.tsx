import { useState } from "react";

interface Task {
  id: string;
  title: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState<string>("");
  const [editId, setEditId] = useState<string | null>(null);

  // ➕ Add or Update Task
  const handleSubmit = () => {
    if (!title) return;

    // If editing → update
    if (editId) {
      const updatedTasks = tasks.map((task) =>
        task.id === editId ? { ...task, title: title } : task,
      );

      setTasks(updatedTasks);
      setEditId(null);
    } else {
      // If not editing → add new task
      const newTask: Task = {
        id: Date.now().toString(),
        title: title,
        
      };

      setTasks([...tasks, newTask]);
    }

    setTitle("");
  };

  // ❌ Delete
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // ✏ Edit
  const handleEditTask = (task: Task) => {
    setTitle(task.title); // Fill input
    setEditId(task.id); // Store which task is editing
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold mb-4">Task App</h1>

      <input
        className="border p-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 mt-2"
      >
        {editId ? "Update Task" : "Add Task"}
      </button>

      <ul className="mt-4 space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex justify-between border p-2">
            {task.title}

            <div className="space-x-2">
              <button
                onClick={() => handleEditTask(task)}
                className="text-green-500"
              >
                Edit
              </button>

              <button
                onClick={() => handleDeleteTask(task.id)}
                className="text-red-500"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
