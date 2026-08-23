import { checkSchema, matchedData, validationResult } from "express-validator";
import Book from "./book.js";
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import { createValidationSchema } from "./utils/validationSchema.js";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3000;

mongoose.connect("mongodb://localhost/express")
    .then(() => console.log("DB connected"))
    .catch(e => console.log("error:", e))

app.get("/", (req, res) => {
    res.send("Digital Book API");
});

app.get("/api/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/books", checkSchema(createValidationSchema), async(req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(400).json({ errors: result.array() });
    }
    const body = matchedData(req);
    const newBook = new Book(body);
    try{
        const savedBook = await newBook.save();
        return res.status(201).send(savedBook);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});