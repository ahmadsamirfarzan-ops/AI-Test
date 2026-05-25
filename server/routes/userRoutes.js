const router = require('express').Router();
const c = require('../controllers/userController');
const { auth, role } = require('../middleware/auth');

router.get('/', auth, role('admin'), c.getUsers);
router.post('/', auth, role('admin'), c.createUser);

module.exports = router;
