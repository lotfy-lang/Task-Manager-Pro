import { validationResult } from "express-validator";

import { Request, Response } from "express";
import { db } from "../db/connection";

/* =========================
   GET ALL TASKS
========================= */
export const getTasks = (req: Request, res: Response) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json(results);
  });
};

/* =========================
   GET TASK BY ID
========================= */
export const getTaskById = (req: Request, res: Response) => {
  const { id } = req.params;

  db.query("SELECT * FROM tasks WHERE id = ?", [id], (err, results: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(results[0]);
  });
};

/* =========================
   CREATE TASK
========================= */
export const createTask = (req: Request, res: Response) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description } = req.body;

  const query = "INSERT INTO tasks (title, description) VALUES (?, ?)";

  db.query(query, [title, description], (err, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "Task created successfully",
      taskId: result.insertId,
    });
  });
};


/* =========================
   UPDATE TASK
========================= */
export const updateTask = (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  const query = `
    UPDATE tasks 
    SET title = ?, description = ?, completed = ?
    WHERE id = ?
  `;

  db.query(query, [title, description, completed, id], (err, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task updated successfully" });
  });
};

/* =========================
   DELETE TASK
========================= */
export const deleteTask = (req: Request, res: Response) => {
  const { id } = req.params;

  db.query("DELETE FROM tasks WHERE id = ?", [id], (err, result: any) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  });
};
