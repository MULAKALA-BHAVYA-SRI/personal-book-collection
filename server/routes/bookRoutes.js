import express from "express";
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";

const router = express.Router();

router.get("/", getBooks); // GET /api/books?userId=...&categoryId=...
router.post("/", createBook); // POST /api/books
router.put("/:id", updateBook); // PUT /api/books/:id
router.delete("/:id", deleteBook); // DELETE /api/books/:id

export default router;
