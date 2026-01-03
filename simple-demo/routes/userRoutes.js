const {
  createUser,
  deleteUser,
  getUsers,
  getAddUsersPage,
  getEditUserPage
} = require('../controllers/userController');

const router = require('express').Router();

router.post('/add', createUser);
router.get('/edit/:id', getEditUserPage);
router.get('/add', getAddUsersPage);
router.delete('/:id', deleteUser);
router.get('/', getUsers);

module.exports = router;
