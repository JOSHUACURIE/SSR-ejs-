const express = require('express');
const userRoutes = require('./routes/userRoutes');
const taskRoutes=require('./routes/taskRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const connectDB = require('./config/db');
const methodOverride = require('method-override');
const app = express();

// connect to database
connectDB();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method'));

// set template engine
app.set('view engine', 'ejs');

// routes
app.use('/users', userRoutes);
app.use('/tasks',taskRoutes);
app.use('/', dashboardRoutes);

// start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
