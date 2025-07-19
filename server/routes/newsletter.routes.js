const express = require("express");
const router = express.Router();

const { sendMessage } = require("../controllers/newsletter.controller");

router.post("/send", sendMessage);

module.exports = router;
