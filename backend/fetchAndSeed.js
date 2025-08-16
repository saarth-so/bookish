// backend/fetchAndSeed.js
import axios from "axios";
import mongoose from "mongoose";
import Book from "./models/Book.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/bookish";

function mapBook(work, genre) {
  return {
    title: work.title,
    author: work.authors?.[0]?.name || "Unknown",
    genres: [genre],
    description: work.subject?.slice(0, 5).join(", ") || "",
    coverUrl: work.cover_id
      ? `https://covers.openlibrary.org/b/id/${work.cover_id}-L.jpg`
      : null,
  };
}

async function fetchBooksByGenre(genre, limit = 15) {
  const url = `https://openlibrary.org/subjects/${genre}.json?limit=${limit}`;
  const { data } = await axios.get(url);
  return data.works.map((w) => mapBook(w, genre));
}

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const genres = ["fantasy", "romance", "mystery", "science_fiction"];
    let allBooks = [];

    for (const g of genres) {
      console.log(`📚 Fetching ${g} books...`);
      const books = await fetchBooksByGenre(g, 20);
      allBooks = allBooks.concat(books);
    }

    await Book.deleteMany({});
    await Book.insertMany(allBooks);

    console.log(`Inserted ${allBooks.length} books`);
    process.exit();
  } catch (err) {
    console.error("Error seeding DB:", err);
    process.exit(1);
  }
}

seed();
