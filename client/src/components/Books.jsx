import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import { Edit, Delete, MenuBook } from "@mui/icons-material";
import api from "../api";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    rating: "",
    id: null,
  });
  const [categoryId, setCategoryId] = useState(
    localStorage.getItem("selectedCategoryId")
  );
  const [categoryName, setCategoryName] = useState(
    localStorage.getItem("selectedCategoryName") || ""
  );
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (categoryId) fetchBooks();

    const onCatChange = () => {
      const id = localStorage.getItem("selectedCategoryId");
      const name = localStorage.getItem("selectedCategoryName") || "";
      setCategoryId(id);
      setCategoryName(name);
    };

    window.addEventListener("category-change", onCatChange);
    return () => window.removeEventListener("category-change", onCatChange);
  }, [categoryId]);

  const fetchBooks = async () => {
    try {
      const res = await api.get(
        `/books?categoryId=${categoryId}&userId=${userId}`
      );
      setBooks(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch books:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const book = {
      ...form,
      rating: Number(form.rating),
      categoryId,
      userId,
    };

    try {
      if (form.id) await api.put(`/books/${form.id}`, book);
      else await api.post("/books", book);

      setForm({ title: "", author: "", rating: "", id: null });
      fetchBooks();
    } catch (err) {
      console.error("❌ Failed to submit book:", err);
    }
  };

  const handleEdit = (book) => {
    setForm({
      title: book.title,
      author: book.author,
      rating: book.rating,
      id: book._id,
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await api.delete(`/books/${id}`);
      fetchBooks();
    }
  };

  if (!categoryId) {
    return (
      <Typography variant="body1" sx={{ flex: 2 }}>
        Select a category to view books.
      </Typography>
    );
  }

  return (
    <Paper
      elevation={3}
      sx={{ p: 2, flex: 2, borderRadius: 3, backgroundColor: "#f9f5ff" }}
    >
      <Typography variant="h6" gutterBottom>
        📖 {categoryName ? `${categoryName} Books` : "Books"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}
      >
        <TextField
          label="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          fullWidth
        />
        <TextField
          label="Rating"
          type="number"
          inputProps={{ min: 0, max: 5, step: 0.1 }}
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
        />
        <Button variant="contained" type="submit">
          {form.id ? "Update" : "Add"}
        </Button>
      </Box>

      <List>
        {books.map((book) => (
          <ListItem
            key={book._id}
            secondaryAction={
              <>
                <IconButton onClick={() => handleEdit(book)}>
                  <Edit />
                </IconButton>
                <IconButton onClick={() => handleDelete(book._id)}>
                  <Delete />
                </IconButton>
              </>
            }
          >
            <MenuBook sx={{ mr: 1 }} />
            <ListItemText
              primary={`${book.title} by ${book.author || "Unknown"}`}
              secondary={`Rating: ${book.rating || "N/A"}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default Books;
