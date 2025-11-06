import express from "express";
import { protect } from "../middleware/UserAuth.js";
import { toggleTodo,createTodo, updateTodo, deleteTodo, getAllTodo } from "../controllers/todoController.js";

const router = express.Router();

router.post("/createTodo", protect, createTodo);
router.patch("/todo/:id",protect, toggleTodo)
router.put("/todo/:id",protect, updateTodo)
router.delete("/todo/:id",protect, deleteTodo)
router.get("/todos",protect, getAllTodo)

export default router;
