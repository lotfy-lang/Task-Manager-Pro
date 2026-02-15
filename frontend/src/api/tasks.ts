import type { Task } from "../types/task";
import axios from "./axios";

/* =========================
   GET ALL TASKS
========================= */
export const getTasks = async (): Promise<Task[]> => {
  const res = await axios.get("/tasks");
  return res.data;
};

/* =========================
   CREATE TASK
========================= */
export const createTask = async (
  task: Omit<Task, "_id" | "id">
): Promise<Task> => {
  const res = await axios.post("/tasks", task);
  return res.data;
};

/* =========================
   UPDATE TASK
========================= */
export const updateTask = async (
  id: string,
  task: Omit<Task, "_id" | "id">
): Promise<Task> => {
  const res = await axios.put(`/tasks/${id}`, task);
  return res.data;
};

/* =========================
   DELETE TASK
========================= */
export const deleteTask = async (id: string): Promise<void> => {
  await axios.delete(`/tasks/${id}`);
};
