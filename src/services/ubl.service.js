const { create } = require("xmlbuilder2");

const generateUBLInvoiceXML = (invoice, company) => {
    const now = new Date();

    const issueDate = now.toISOString().split("T")[0];
    const issueTime = now.toTimeString().split(" ")[0];

    const doc = create({ version: "1.0", encoding: "UTF-8" })
        .ele("Invoice", {
            xmlns: "urn:oasis:names:specification:ubl:schema:xsd:Invoice-2",
            "xmlns:cac":
                "urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2",
            "xmlns:cbc":
                "urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2",
        });

    doc.ele("cbc:ProfileID")
        .txt("reporting:1.0")
        .up();

    doc.ele("cbc:ID")
        .txt(invoice.invoiceNumber)
        .up();

    doc.ele("cbc:UUID")
        .txt(invoice.uuid)
        .up();

    doc.ele("cbc:IssueDate")
        .txt(issueDate)
        .up();

    doc.ele("cbc:IssueTime")
        .txt(issueTime)
        .up();

    doc.ele("cbc:InvoiceTypeCode")
        .txt(
            invoice.invoiceType === "B2B"
                ? "388"
                : "simplified"
        )
        .up();

    const supplierParty =
        doc.ele("cac:AccountingSupplierParty");

    supplierParty
        .ele("cac:Party")
        .ele("cbc:Name")
        .txt(company.companyName)
        .up()
        .up()
        .up();

    const customerParty =
        doc.ele("cac:AccountingCustomerParty");

    customerParty
        .ele("cac:Party")
        .ele("cbc:Name")
        .txt(invoice.customerName)
        .up()
        .up()
        .up();

    const taxTotal =
        doc.ele("cac:TaxTotal");

    taxTotal
        .ele("cbc:TaxAmount", {
            currencyID: "SAR",
        })
        .txt(invoice.vatAmount)
        .up();

    const legalMonetaryTotal =
        doc.ele("cac:LegalMonetaryTotal");

    legalMonetaryTotal
        .ele("cbc:TaxExclusiveAmount", {
            currencyID: "SAR",
        })
        .txt(invoice.subtotal)
        .up();

    legalMonetaryTotal
        .ele("cbc:TaxInclusiveAmount", {
            currencyID: "SAR",
        })
        .txt(invoice.totalAmount)
        .up();

    invoice.items.forEach((item, index) => {
        const line =
            doc.ele("cac:InvoiceLine");

        line
            .ele("cbc:ID")
            .txt(index + 1)
            .up();

        line
            .ele("cbc:InvoicedQuantity")
            .txt(item.quantity)
            .up();

        line
            .ele("cbc:LineExtensionAmount", {
                currencyID: "SAR",
            })
            .txt(item.lineTotal)
            .up();

        line
            .ele("cac:Item")
            .ele("cbc:Name")
            .txt(item.name)
            .up()
            .up();

        line
            .ele("cac:Price")
            .ele("cbc:PriceAmount", {
                currencyID: "SAR",
            })
            .txt(item.unitPrice)
            .up()
            .up();
    });

    return doc.end({
        prettyPrint: true,
    });
};

module.exports = generateUBLInvoiceXML;
