import express from "express";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategories); // GET /api/categories?userId=...
router.post("/", createCategory); // POST /api/categories
router.put("/:id", updateCategory); // PUT /api/categories/:id
router.delete("/:id", deleteCategory); // DELETE /api/categories/:id

export default router;
