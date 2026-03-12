const express = require('express');
const router = express.Router();
const { getStatus, getInfo } = require('../controllers/apiController');

// API Status endpoint
router.get('/status', getStatus);

// API Info endpoint
router.get('/info', getInfo);

module.exports = router;
