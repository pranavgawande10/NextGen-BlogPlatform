const express = require("express");

const router = express.Router();

const { generateDescription } = require("../controllers/openai.controller");

const { isAuthenticated } = require("../middleware/auth.middleware");

router.post("/generate-description", isAuthenticated, generateDescription);

module.exports = router;
