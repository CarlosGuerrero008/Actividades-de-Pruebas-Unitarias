// src/views/TodoList.tsx

import React, { useState } from "react";

interface Task {
  id: number;
  text: string;
}

const TodoList: React.FC = () => {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = () => {
    const trimmed = taskText.trim();
    if (trimmed === "") return;

    const newTask: Task = {
      id: Date.now(),
      text: trimmed,
    };

    setTasks((prev) => [...prev, newTask]);
    setTaskText("");
  };

  const handleDeleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="p-8 bg-white min-h-screen text-slate-800">
      <h1 className="text-3xl font-bold mb-6">Lista de Tareas</h1>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Escribe una tarea"
          className="border border-slate-300 rounded px-4 py-2 text-lg w-full max-w-md"
        />
        <button
          onClick={handleAddTask}
          className="bg-emerald-600 text-white px-6 py-2 rounded hover:bg-emerald-700 text-lg"
        >
          Agregar
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="text-lg text-slate-500">No hay tareas aún.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-slate-100 border border-slate-300 rounded px-4 py-2"
            >
              <span className="text-lg">{task.text}</span>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
