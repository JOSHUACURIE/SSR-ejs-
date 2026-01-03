const router = require('express').Router();
const {
  createTask,
  deleteTask,
  updateTask,
  getTaskById,
  getAllTasks,
  getAddTasksPage,
  getEditTaskPage
} = require('../controllers/taskController');


router.get('/', getAllTasks);

router.post('/add', createTask);


router.get('/edit/:id', getTaskById);

router.post('/edit/:id', updateTask);
router.get('/add',getAddTasksPage);
router.get('/edit/:id', getEditTaskPage);
router.get('/delete/:id', deleteTask);

module.exports = router;
