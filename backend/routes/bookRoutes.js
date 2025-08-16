import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { genres } = req.query; 
    if (!genres) return res.json([]);

    const genreArray = genres.split(",");

    let books;
    if (genreArray.length === 2) {
      // Match books that contain BOTH genres
      books = await Book.find({ genres: { $all: genreArray } });
    } else {
      // Match books that contain at least the one genre
      books = await Book.find({ genres: genreArray[0] });
    }

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
