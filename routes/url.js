const express = require("express");
const router = express.Router();
const {
  generateNewShortURl,
  handleGetAnalytics,
  handleGetUrl,
} = require("../controller/url");

router.post("/", generateNewShortURl);
router.get("/:shortId", handleGetUrl);
router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;
