import express from "express";
import {
    register,
    login,
    getAllTodo
} from "../controllers/userController.js"
import {protect} from "../middleware/UserAuth.js"

  const router = express.Router()

router.post("/register",register)
router.post("/login",login)
router.get("/todos",protect,getAllTodo)

export default router