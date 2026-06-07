const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        quantity: {
            type: Number,
            required: true,
        },

        unitPrice: {
            type: Number,
            required: true,
        },

        lineTotal: {
            type: Number,
            required: true,
        },
    },
    { _id: false }
);

const invoiceSchema = new mongoose.Schema(
    {
        invoiceNumber: {
            type: String,
            required: true,
            unique: true,
        },

        invoiceType: {
            type: String,
            enum: ["B2B", "B2C"],
            required: true,
        },

        uuid: {
            type: String,
            required: true,
            unique: true,
        },

        icv: {
            type: Number,
            required: true,
        },

        pih: {
            type: String,
            default: "",
        },

        invoiceHash: {
            type: String,
            default: "",
        },

        customerName: {
            type: String,
            required: true,
        },

        customerVat: {
            type: String,
            default: "",
        },

        items: [itemSchema],

        subtotal: Number,

        vatAmount: Number,

        totalAmount: Number,

        qrCode: String,

        xml: String,

        signedXml: String,

        zatcaStatus: {
            type: String,
            enum: [
                "DRAFT",
                "PENDING",
                "REPORTED",
                "CLEARED",
                "REJECTED",
            ],
            default: "DRAFT",
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Invoice",
    invoiceSchema
);
