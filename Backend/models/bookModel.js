import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    name: { type: String, required: true },
    society: { type: String, required: true },
    date: { type: Date, required: true },
    category: { type: String, required: true },
    image: { type: String }
});

const Book = mongoose.model('Book', bookSchema, 'books'); // Explicitly use 'books' collection
export default Book;
