import { useState, type FormEvent } from "react";
import { Button, formatDate } from "@acme/shared";

interface Task {
  id: string;
  text: string;
  done: boolean;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

  function addTask(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), text: trimmed, done: false }]);
    setText("");
  }

  function toggleTask(id: string) {
    const task = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    // Pendo Track Event: fires only when a task changes from not done to done, not when it's reopened.
    if (task && !task.done) {
      window.pendo?.track("task_completed", {
        done: true,
        remainingCount: tasks.filter((t) => !t.done).length - 1,
        totalTaskCount: tasks.length,
      });
    }
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>To-Do List</h1>
      <p>{formatDate(new Date())}</p>

      <form className="row" onSubmit={addTask}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
        />
        <Button type="submit">Add</Button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "done" : ""}>
            <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
            <span>{task.text}</span>
            <Button variant="danger" onClick={() => deleteTask(task.id)}>
              Delete
            </Button>
          </li>
        ))}
      </ul>

      <p>{remaining} task{remaining === 1 ? "" : "s"} left</p>
    </main>
  );
}
