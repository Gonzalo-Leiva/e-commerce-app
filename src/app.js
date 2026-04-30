const express = require('express');
const path = require('path');
const rUser = require('./modules/user/user.routes');
const { errorHandler } = require('./middlewares/error.middleware');
const app = express();


app.use(express.json());


app.use("/user",rUser);

app.get('/', (req, res) => {
  res.send('Server is running');
});


app.use(errorHandler);


module.exports = app;
