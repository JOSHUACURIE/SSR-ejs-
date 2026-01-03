const Task = require('../model/Task');
const User = require('../model/User');

const createTask = async (req, res) => {
  try {
    const { name, description, date } = req.body;
    await Task.create({ name, description, date });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating task");
  }
};

const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting task");
  }
};

const getAllTasks = async (req, res) => {
  try {
    const users = await User.find();
    const tasks = await Task.find();


  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};


const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).send("Task not found");
    }
   
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
const getEditTaskPage = async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.render('editTask', { task });
};

const updateTask = async (req, res) => {
  try {
    const { name, description, date } = req.body;
    await Task.findByIdAndUpdate(
      req.params.id,
      { name, description, date },
      { new: true }
    );
    res.redirect('/tasks');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating task");
  }
};
const getAddTasksPage = (req, res) => {
  res.render('addTask');
};

module.exports = {
  createTask,
  deleteTask,
  getAllTasks,
  getTaskById,
  updateTask,
  getAddTasksPage,
  getEditTaskPage
};
