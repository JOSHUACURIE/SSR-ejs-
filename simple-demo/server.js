const express = require('express');
const userRoutes = require('./routes/userRoutes');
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

// start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
