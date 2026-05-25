const router = require('express').Router();
const c = require('../controllers/bookController');
const { auth, role } = require('../middleware/auth');

router.get('/', auth, c.getBooks);
router.post('/', auth, role('admin'), c.createBook);
router.put('/:id', auth, role('admin'), c.updateBook);
router.delete('/:id', auth, role('admin'), c.deleteBook);

module.exports = router;
