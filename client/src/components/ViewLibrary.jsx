import { useState, useEffect } from "react";
import {
  Grid,
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import api from "../api";

const ViewLibrary = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [books, setBooks] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get(`/categories?userId=${userId}`);
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, [userId]);

  useEffect(() => {
    const fetchBooks = async () => {
      if (selectedCategory) {
        try {
          const res = await api.get(
            `/books?categoryId=${selectedCategory._id}&userId=${userId}`
          );
          setBooks(res.data);
        } catch (err) {
          console.error("Failed to fetch books:", err);
        }
      }
    };
    fetchBooks();
  }, [selectedCategory, userId]);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: 600, color: "#4a5568" }}
      >
        📚 View Library
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
              📂 Categories
            </Typography>
            <List>
              {categories.map((cat) => (
                <ListItem
                  button
                  key={cat._id}
                  selected={selectedCategory?._id === cat._id}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <ListItemText primary={cat.name} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
              📖{" "}
              {selectedCategory
                ? `${selectedCategory.name} Books`
                : "Select a category"}
            </Typography>
            {books.length === 0 && selectedCategory ? (
              <Typography>No books found in this category.</Typography>
            ) : (
              <List>
                {books.map((book) => (
                  <ListItem key={book._id}>
                    <ListItemText
                      primary={`${book.title} by ${book.author || "Unknown"}`}
                      secondary={`Rating: ${book.rating || "N/A"}`}
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ViewLibrary;
