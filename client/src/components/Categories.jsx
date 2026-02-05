import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Paper,
} from "@mui/material";
import { Edit, Delete, Folder } from "@mui/icons-material";
import api from "../api";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", id: null });
  const [selected, setSelected] = useState(
    localStorage.getItem("selectedCategoryId")
  );
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get(`/categories?userId=${userId}`);
      setCategories(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch categories:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    if (!trimmedName) return;

    const duplicate = categories.find(
      (cat) =>
        cat.name.toLowerCase() === trimmedName.toLowerCase() &&
        cat._id !== form.id
    );
    if (duplicate) {
      alert("⚠️ Category with this name already exists!");
      return;
    }

    const payload = { name: trimmedName, userId };

    if (form.id) {
      await api.put(`/categories/${form.id}`, payload);
    } else {
      await api.post("/categories", payload);
    }

    setForm({ name: "", id: null });
    fetchCategories();
  };

  const handleEdit = (cat) => setForm({ name: cat.name, id: cat._id });

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    }
  };

  const handleSelect = (cat) => {
    localStorage.setItem("selectedCategoryId", cat._id);
    localStorage.setItem("selectedCategoryName", cat.name);
    setSelected(cat._id);
    window.dispatchEvent(new Event("category-change"));
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        flex: 1,
        minWidth: 250,
        borderRadius: 3,
        backgroundColor: "#f3e8ff",
      }}
    >
      <Typography variant="h6" gutterBottom>
        📂 Categories
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", gap: 1, mb: 2 }}
      >
        <TextField
          label="Category"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          fullWidth
          size="small"
          required
        />
        <Button variant="contained" type="submit">
          {form.id ? "Update" : "Add"}
        </Button>
      </Box>
      <List>
        {categories.map((cat) => (
          <ListItem
            button
            key={cat._id}
            selected={selected === cat._id}
            onClick={() => handleSelect(cat)}
            secondaryAction={
              <>
                <IconButton edge="end" onClick={() => handleEdit(cat)}>
                  <Edit />
                </IconButton>
                <IconButton edge="end" onClick={() => handleDelete(cat._id)}>
                  <Delete />
                </IconButton>
              </>
            }
            sx={{ cursor: "pointer" }}
          >
            <Folder sx={{ mr: 1 }} />
            <ListItemText primary={cat.name} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default Categories;
