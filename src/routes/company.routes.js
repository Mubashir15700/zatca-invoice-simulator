const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const { createCompany, getCompany, } = require("../controllers/company.controller");

router.post("/", protect, createCompany);
router.get("/", protect, getCompany);

module.exports = router;
