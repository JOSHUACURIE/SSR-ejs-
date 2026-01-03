const {
  createUser,
  deleteUser,
  getUsers,
  getAddUsersPage
} = require('../controllers/userController');

const router = require('express').Router();

router.post('/add', createUser);
router.get('/add', getAddUsersPage);
router.delete('/:id', deleteUser);
router.get('/', getUsers);

module.exports = router;
