const router = require('express').Router();
const c = require('../controllers/borrowController');
const { auth } = require('../middleware/auth');

router.post('/borrow/:bookId', auth, c.borrow);
router.post('/return/:bookId', auth, c.returnBook);
router.get('/borrowed', auth, c.getBorrowed);

module.exports = router;
