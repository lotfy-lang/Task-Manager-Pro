import { Router } from "express";
import { createTaskValidation } from "../middlewares/taskValidation";

import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController";

const router = Router();

/* =========================
   GET ALL TASKS
========================= */
router.get("/", getTasks);

/* =========================
   GET TASK BY ID
========================= */
router.get("/:id", getTaskById);

/* =========================
   CREATE TASK (WITH VALIDATION)
========================= */
router.post("/", createTaskValidation, createTask);

/* =========================
   UPDATE TASK
========================= */
router.put("/:id", updateTask);

/* =========================
   DELETE TASK
========================= */
router.delete("/:id", deleteTask);

export default router;
