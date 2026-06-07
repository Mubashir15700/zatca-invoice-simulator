const CryptoJS = require("crypto-js");

const generateInvoiceHash = (xml) => {
    return CryptoJS.SHA256(xml).toString(CryptoJS.enc.Base64);
};

module.exports = generateInvoiceHash;
