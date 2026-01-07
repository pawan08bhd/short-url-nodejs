const express = require('express');

const router = express.Router();

const { handleGenerateNewShortURL,
    handleGetAnalytics
 } = require('../controllers/url');

// POST route to shorten a URL
router.post('/',handleGenerateNewShortURL );

router.get('/analytics/:shortID',handleGetAnalytics );

module.exports = router;


