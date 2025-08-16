import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, default: "Unknown" },
  genres: [String],
  description: String,
  coverUrl: String,
});

export default mongoose.model("Book", bookSchema);