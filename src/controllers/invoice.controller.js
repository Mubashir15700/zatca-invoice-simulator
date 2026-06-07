const Invoice = require("../models/Invoice");
const Company = require("../models/Company");

const generateQRCode = require("../services/qr.service");
const generateUBLInvoiceXML = require("../services/ubl.service");
const generateInvoiceHash = require("../services/hash.service");
const validateInvoice = require("../services/zatca.service");
const calculateInvoiceTotals = require("../services/invoice-calculation.service");
const getNextICV = require("../services/icv.service");
const getPreviousInvoiceHash = require("../services/pih.service");

const { v4: uuidv4 } = require("uuid");

const createInvoice = async (req, res) => {
    try {
        const company =
            await Company.findOne({ createdBy: req.user._id });

        if (!company) {
            return res.status(400).json({
                message: "Company profile not configured",
            });
        }

        const { invoiceType, customerName, customerVat, items } = req.body;

        // Generate next ZATCA invoice counter (ICV)
        const icv = await getNextICV();

        // Get previous invoice hash for ZATCA hash chaining (PIH)
        const pih = await getPreviousInvoiceHash();

        const {
            normalizedItems,
            subtotal,
            vatAmount,
            totalAmount,
        } = calculateInvoiceTotals(items);

        const uuid = uuidv4();

        const invoiceData = {
            invoiceNumber: `INV-${icv}`,
            invoiceType,
            uuid,
            icv,
            pih,
            customerName,
            customerVat: customerVat || "",
            items: normalizedItems,
            subtotal,
            vatAmount,
            totalAmount,
            createdBy: req.user._id,
        };

        invoiceData.xml = generateUBLInvoiceXML(invoiceData, company);
        invoiceData.invoiceHash = generateInvoiceHash(invoiceData.xml);
        invoiceData.qrCode = await generateQRCode(invoiceData);
        invoiceData.zatcaStatus = "DRAFT";

        const invoice = await Invoice.create(invoiceData);

        res.status(201).json({
            id: invoice._id,
            invoiceNumber: invoice.invoiceNumber,
            invoiceType: invoice.invoiceType,
            totalAmount: invoice.totalAmount,
            zatcaStatus: invoice.zatcaStatus,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.find({
            createdBy: req.user._id,
        }).sort({
            createdAt: -1,
        });

        res.json(invoices);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getInvoiceById = async (req, res) => {
    try {
        const invoice = await Invoice.findOne({
            _id: req.params.id,
            createdBy: req.user._id,
        });

        if (!invoice) {
            return res.status(404).json({
                message: "Invoice not found",
            });
        }

        res.json(invoice);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const submitInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findOne({
            _id: req.params.id,
            createdBy: req.user._id,
        });

        if (!invoice) {
            return res.status(404).json({
                message: "Invoice not found",
            });
        }

        // MOCK ZATCA VALIDATION
        // Currently validates the invoice locally.
        // Later this will be replaced with a real
        // ZATCA Reporting/Clearance API request.
        const result = validateInvoice(invoice);

        if (!result.valid) {
            // Simulate ZATCA rejection
            invoice.status = "REJECTED";

            await invoice.save();

            return res.status(400).json({
                status: "REJECTED",
                errors: result.errors,
            });
        }

        // Simulate successful ZATCA clearance
        // In production, status should be based on
        // the actual response from ZATCA.
        invoice.status = "CLEARED";

        await invoice.save();

        res.json({
            status: "CLEARED",
            invoiceNumber:
                invoice.invoiceNumber,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createInvoice,
    getInvoices,
    getInvoiceById,
    submitInvoice,
};
