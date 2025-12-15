const express = require('express');
const {
    addBookHandler,
    getAllBooksHandler,
    getBookByIdHandler,
    updateBookHandler,
    deleteBookHandler
} = require('./handler');

const router = express.Router();

router.post('/books', addBookHandler);
router.get('/books', getAllBooksHandler);
router.get('/books/:bookId', getBookByIdHandler);
router.put('/books/:bookId', updateBookHandler);
router.delete('/books/:bookId', deleteBookHandler);

module.exports = router;