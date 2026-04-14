const express = require("express");

const { classifyName } = require("../controllers/classify.controller");

const router = express.Router();

router.get("/classify", classifyName);

module.exports = router;
