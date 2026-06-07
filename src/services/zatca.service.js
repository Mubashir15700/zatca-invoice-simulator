const validateInvoice = (invoice) => {
    const errors = [];

    if (!invoice.uuid) {
        errors.push("UUID missing");
    }

    if (!invoice.customerVat) {
        errors.push("Customer VAT missing");
    }

    if (invoice.total <= 0) {
        errors.push("Invalid total");
    }

    return {
        valid: errors.length === 0,
        errors,
    };
};

module.exports = validateInvoice;
