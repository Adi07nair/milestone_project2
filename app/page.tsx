
"use client";

import { useState } from "react";
import { useTasks } from "./context/TasksContext";

export default function Home() {
  const { tasks, addTask, editTask, deleteTask, toggleTask } = useTasks();

  const [newTask, setNewTask] = useState("");
  const [subjects, setSubjects] = useState("");
 const [hours, setHours] = useState(4);
 const [days, setDays] = useState(7);
 const [difficulty, setDifficulty] = useState("Moderate");
 const [studyPlan, setStudyPlan] = useState("");
 const [loading, setLoading] = useState(false);
 const [aiError, setAiError] = useState("");

  function handleAddTask() {
    if (!newTask.trim()) return;
    addTask(newTask.trim());
    setNewTask("");
  }
  async function generateStudyPlan() {
  setLoading(true);
  setAiError("");
  setStudyPlan("");

  try {
    const response = await fetch("/api/study-plan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subjects,
        hours,
        days,
        difficulty,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }

    setStudyPlan(data.plan);

  } catch (error) {
    setAiError(
      error instanceof Error ? error.message : "AI request failed"
    );
  } finally {
    setLoading(false);
  }
}

  const completed = tasks.filter(task => task.done).length;

  return (
    <main className="min-h-screen bg-[#f7f6fc] text-gray-900">
      <nav className="bg-white border-b px-8 py-5 flex justify-between">
        <h1 className="text-2xl font-bold text-purple-700">
          StudySmart AI
        </h1>
        <span className="text-gray-500">Student Dashboard</span>
      </nav>

      <section className="max-w-5xl mx-auto p-8">
        <h2 className="text-3xl font-bold">
          Welcome back, Student! 👋
        </h2>

        <p className="text-gray-500 mt-2">
          Plan your studies. Achieve your goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500">Total Tasks</p>
            <h3 className="text-3xl font-bold mt-2">{tasks.length}</h3>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500">Completed</p>
            <h3 className="text-3xl font-bold mt-2 text-green-600">
              {completed}
            </h3>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500">Pending</p>
            <h3 className="text-3xl font-bold mt-2 text-purple-600">
              {tasks.length - completed}
            </h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
          <h3 className="text-xl font-bold mb-4">
            My Study Tasks
          </h3>

          <div className="flex gap-3 mb-6">
            <input
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") handleAddTask();
              }}
              placeholder="Enter a new study task..."
              className="border rounded-lg p-3 flex-1 min-w-0"
            />

            <button
              onClick={handleAddTask}
              className="bg-purple-700 text-white px-5 rounded-lg"
            >
              Add
            </button>
          </div>

          <div className="space-y-3">
            {tasks.map(task => (
              <div
                key={task.id}
                className="border rounded-lg p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />

                  <div>
                    <p className={task.done ? "line-through text-gray-400" : "font-semibold"}>
                      {task.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {task.subject}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      const title = prompt("Edit task:", task.title);
                      if (title?.trim()) editTask(task.id, title.trim());
                    }}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
  <h3 className="text-2xl font-bold text-purple-700">
    ✨ AI Study Planner
  </h3>

  <p className="text-gray-500 mt-2">
    Generate your personalized study timetable using Gemini AI.
  </p>

  <div className="mt-5 space-y-4">
    <div>
      <label className="font-semibold block mb-2">
        Enter your subjects
      </label>
      <input
        value={subjects}
        onChange={e => setSubjects(e.target.value)}
        placeholder="Mathematics, Physics, Computer Science"
        className="border rounded-lg p-3 w-full"
      />
    </div>

    <div>
      <label className="font-semibold block mb-2">
        Study hours per day
      </label>
      <input
        type="number"
        min="1"
        max="12"
        value={hours}
        onChange={e => setHours(Number(e.target.value))}
        className="border rounded-lg p-3 w-full"
      />
    </div>

    <div>
      <label className="font-semibold block mb-2">
        Preparation days
      </label>
      <input
        type="number"
        min="1"
        max="30"
        value={days}
        onChange={e => setDays(Number(e.target.value))}
        className="border rounded-lg p-3 w-full"
      />
    </div>

    <div>
      <label className="font-semibold block mb-2">
        Difficulty level
      </label>
      <select
        value={difficulty}
        onChange={e => setDifficulty(e.target.value)}
        className="border rounded-lg p-3 w-full"
      >
        <option>Easy</option>
        <option>Moderate</option>
        <option>Hard</option>
      </select>
    </div>

    <button
      onClick={generateStudyPlan}
      disabled={loading || !subjects.trim()}
      className="bg-purple-700 text-white rounded-lg px-6 py-3 w-full disabled:opacity-50"
    >
      {loading ? "Generating your plan..." : "Generate AI Study Plan ✨"}
    </button>

    {aiError && (
      <p className="text-red-600">{aiError}</p>
    )}

    {studyPlan && (
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-5">
        <h4 className="text-xl font-bold text-purple-800 mb-3">
          Your Personalized Study Plan
        </h4>
        <pre className="whitespace-pre-wrap text-gray-800 font-sans">
          {studyPlan}
        </pre>
      </div>
    )}
  </div>
</div>
      </section>
    </main>
  );
}
