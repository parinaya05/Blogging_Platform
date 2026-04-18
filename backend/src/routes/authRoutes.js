const express = require('express');
const { signup, login } = require('../Controllers/authController');
const router = express.Router();

// Matches the signup logic from Experiment 2
router.post('/signup', signup);

// Matches the login logic from Experiment 2
router.post('/login', login);

module.exports = router;