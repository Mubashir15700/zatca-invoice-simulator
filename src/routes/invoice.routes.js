const express = require("express");

const protect = require("../middleware/auth.middleware");
const { validateCreateInvoice, } = require("../validators/invoice.validator");
const {
    createInvoice,
    getInvoices,
    getInvoiceById,
    submitInvoice,
} = require("../controllers/invoice.controller");

const router = express.Router();

router.use(protect);

router.post("/", validateCreateInvoice, createInvoice);
router.get("/", getInvoices);
router.get("/:id", getInvoiceById);
router.post("/:id/submit", submitInvoice);

module.exports = router;
