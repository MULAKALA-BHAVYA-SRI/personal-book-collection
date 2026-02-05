import Category from "../models/Category.js";

export const getCategories = async (req, res) => {
  try {
    const { userId } = req.query;
    const categories = await Category.find({ userId });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, userId } = req.body;
    const category = new Category({ name, userId });
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: "Failed to create category" });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: "Failed to update category" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete category" });
  }
};
