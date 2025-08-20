import React, { createContext, useContext, useEffect, useReducer } from "react";
import { v4 as uuid } from "uuid";
import useLocalStorage from "../hooks/useLocalStorage";

const TasksContext = createContext(null);

const initial = [];

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const now = Date.now();
      const t = {
        id: uuid(),
        title: action.payload.title.trim(),
        notes: action.payload.notes?.trim() || "",
        dueDate: action.payload.dueDate || null, // "YYYY-MM-DD"
        priority: action.payload.priority || "medium",
        status: "todo",
        tags: action.payload.tags || [],
        createdAt: now,
        updatedAt: now,
        completedAt: null,
      };
      return [t, ...state];
    }
    case "UPDATE": {
      const { id, updates } = action.payload;
      return state.map(t =>
        t.id === id
          ? {
              ...t,
              ...updates,
              updatedAt: Date.now(),
              completedAt:
                updates.status === "done" ? (t.completedAt || Date.now()) :
                updates.status && updates.status !== "done" ? null : t.completedAt,
            }
          : t
      );
    }
    case "DELETE": {
      return state.filter(t => t.id !== action.payload.id);
    }
    case "LOAD": {
      return action.payload;
    }
    default:
      return state;
  }
}

export function TasksProvider({ children }) {
  const [stored, setStored] = useLocalStorage("tasks", initial);
  const [state, dispatch] = useReducer(reducer, stored);

  useEffect(() => setStored(state), [state, setStored]);

  const addTask = (data) => dispatch({ type: "ADD", payload: data });
  const updateTask = (id, updates) => dispatch({ type: "UPDATE", payload: { id, updates } });
  const deleteTask = (id) => dispatch({ type: "DELETE", payload: { id } });

  const value = { tasks: state, addTask, updateTask, deleteTask };
  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used within TasksProvider");
  return ctx;
}
