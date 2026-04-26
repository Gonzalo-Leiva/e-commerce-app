const express = require('express');
const path = require('path');

const app = express();


app.use(express.json());


app.get('/', (req, res) => {
  res.send('Server is running');
});



module.exports = app;
