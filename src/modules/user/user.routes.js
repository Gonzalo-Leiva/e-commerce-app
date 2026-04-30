const express = require('express');
const router = express.Router();

// Import controller functions (adjust path as needed)
const { register, login, logout } = require('./user.controller');
const { validate } = require('../../middlewares/auth.middleware');
const { userSchema } = require('./user.validator');

router.post('/register', validate(userSchema), register);
//router.post('/login', login);
//router.post('/logout', logout);

module.exports = router;