const express = require('express');
const router = express.Router();
const path = require('path');
const { getHome, getAbout } = require('../controllers/pageController');

// Home page
router.get('/', getHome);

// About page
router.get('/about', getAbout);

module.exports = router;
