const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

//middle ware to convert incoming data into json
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Import routes
const pageRoutes = require('./routes/pageRoutes');
const profileRoutes = require('./routes/profileRoutes');

// Use routes
app.use('/', pageRoutes);
app.use('/', profileRoutes);

app.listen(5000, () => {
    console.log('Server started at http://localhost:5000');
});