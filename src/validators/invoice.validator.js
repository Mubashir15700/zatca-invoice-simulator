const validateCreateInvoice = (req, res, next) => {
    const { invoiceType, customerVat, items } = req.body;

    if (!["B2B", "B2C"].includes(invoiceType)) {
        return res.status(400).json({
            message: "Invalid invoice type",
        });
    }

    if (invoiceType === "B2B" && !customerVat) {
        return res.status(400).json({
            message:
                "Customer VAT is required for B2B invoices",
        });
    }

    if (!items?.length) {
        return res.status(400).json({
            message:
                "Invoice must contain at least one item",
        });
    }

    for (const item of items) {
        if (!item.name?.trim()) {
            return res.status(400).json({
                message:
                    "Item name is required",
            });
        }

        if (item.quantity <= 0) {
            return res.status(400).json({
                message:
                    "Quantity must be greater than 0",
            });
        }

        if (item.unitPrice < 0) {
            return res.status(400).json({
                message:
                    "Unit price cannot be negative",
            });
        }
    }

    next();
};

module.exports = {
    validateCreateInvoice,
};
