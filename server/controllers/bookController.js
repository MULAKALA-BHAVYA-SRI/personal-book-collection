import Book from "../models/Book.js";

export const getBooks = async (req, res) => {
  try {
    const { userId, categoryId } = req.query;
    const filter = { userId };
    if (categoryId) filter.categoryId = categoryId;

    const books = await Book.find(filter).populate("categoryId");
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch books" });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author, rating, categoryId, userId } = req.body;
    const book = new Book({ title, author, rating, categoryId, userId });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: "Failed to create book" });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { title, author, rating } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, rating },
      { new: true }
    );
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: "Failed to update book" });
  }
};

export const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete book" });
  }
};
