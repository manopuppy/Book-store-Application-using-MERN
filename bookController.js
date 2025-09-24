const Book = require('../models/Book');

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.addBook = async (req, res) => {
  try {
    const { title, author, price, description, coverImage } = req.body;
    const newBook = new Book({ title, author, price, description, coverImage });
    await newBook.save();
    res.json(newBook);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add book' });
  }
};
