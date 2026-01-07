
const URL = require('../models/url');
const { nanoid } = require('nanoid');


async function handleGenerateNewShortURL(req, res) {
  const body = req.body;
  if (!body || !body.url) {
    return res.status(400).send("Invalid request: URL is required");
  }
  const shortURLID = nanoid(8);
  await URL.create({
    originalURL: body.url,
    shortURL: shortURLID,
    visitHistory: [],
    createdBy : req.user._id,
  });
  return res.render("home",{id:shortURLID});
}
    
    
async function handleGetAnalytics(req, res) {
  const shortID = req.params.shortID;
  const result = await URL.findOne({ shortURL: shortID });
  res.json({totalClicks: result.visitHistory.length, 
    analytics : result.visitHistory,
  });
}


module.exports = { handleGenerateNewShortURL,
    handleGetAnalytics
 };