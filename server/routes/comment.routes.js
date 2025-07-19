const express = require("express");
const router = express.Router();

const {
  addComment,
  viewComments,
} = require("../controllers/comment.controller");

router.post("/:id", addComment);
router.get("/:id", viewComments);

module.exports = router;
