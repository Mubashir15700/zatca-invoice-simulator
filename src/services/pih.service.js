const Invoice = require("../models/Invoice");

const getPreviousInvoiceHash = async () => {
    const lastInvoice = await Invoice.findOne().sort({ createdAt: -1 });

    return lastInvoice ? lastInvoice.invoiceHash : "";
};

module.exports = getPreviousInvoiceHash;
