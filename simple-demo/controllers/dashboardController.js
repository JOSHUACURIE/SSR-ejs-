const User = require('../model/User');
const Task = require('../model/Task');

const getDashboard = async (req, res) => {
  try {
    const users = await User.find();
    const tasks = await Task.find();

    res.render('index', { users, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

module.exports = { getDashboard };
