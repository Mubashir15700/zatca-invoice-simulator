const calculateInvoiceTotals = (items) => {
    const normalizedItems = items.map((item) => ({
        ...item,
        lineTotal: Number(
            (item.quantity * item.unitPrice).toFixed(2)
        ),
    }));

    const subtotal = Number(normalizedItems
        .reduce(
            (sum, item) => sum + item.lineTotal,
            0
        )
        .toFixed(2)
    );

    const vatAmount = Number(
        (subtotal * 0.15).toFixed(2)
    );

    const totalAmount = Number(
        (subtotal + vatAmount).toFixed(2)
    );

    return {
        normalizedItems,
        subtotal,
        vatAmount,
        totalAmount,
    };
};

module.exports = calculateInvoiceTotals;
