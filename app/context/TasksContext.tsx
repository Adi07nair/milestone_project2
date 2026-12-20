
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export type Task = {
  id: number;
  subject: string;
  title: string;
  done: boolean;
};

type TaskContextType = {
  tasks: Task[];
  addTask: (title: string) => void;
  editTask: (id: number, title: string) => void;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("studysmart-tasks");

    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch {
        console.error("Could not load saved tasks");
      }
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("studysmart-tasks", JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  function addTask(title: string) {
    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        subject: "General",
        title,
        done: false,
      },
    ]);
  }

  function editTask(id: number, title: string) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, title } : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  function toggleTask(id: number) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, editTask, deleteTask, toggleTask }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used inside TasksProvider");
  }

  return context;
}
