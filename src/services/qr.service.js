const QRCode = require("qrcode");

const generateQRCode = async (invoice) => {
    const qrData = JSON.stringify({
        seller: "Demo Company",
        vatNumber: "1234567890",
        invoiceNumber: invoice.invoiceNumber,
        total: invoice.total,
        vat: invoice.vat,
        timestamp: new Date().toISOString(),
    });

    const qrBase64 = await QRCode.toDataURL(qrData);

    return qrBase64;
};

module.exports = generateQRCode;
