export function invoiceExtractionTool() {
  return {
    name: "extract_invoice_data",
    description:
      "Extract structured data from an invoice pdf, the data includes charges, lineitems etc. this should be used when the user asks to extract data from certain invoice",
    input_schema: {
      type: "object" as const,
      properties: {
        invoiceNumber: {
          type: "string",
          description:
            'The invoice number as shown on the document, it will be an alphanumeric string that is used to uniquely identify an invoice, it can be titled something like "Invoice No" or "Invoice Number", etc',
        },
        date: {
          type: "string",
          description:
            'The invoice date in iso format, this is the date on which the invoice was generated, it can be titled something like "Invoice Date" or "Inv Date" etc',
        },
        taxableAmount: {
          type: "number",
          description:
            "The total taxable amount before GST or any other type of tax, and make sure it's in INR, it should be a non negative number, parse this as number without any formatting or anything",
        },
        gstPercentage: {
          type: "number",
          description:
            "The GST percentage should be calculated by dividing total amount with the taxable amount, and please round it off to the nearest integer.",
        },
        gstType: {
          type: "string",
          enum: ["inter", "intra"],
          describe:
            "The gst type can be determined by types of gst mentioned in the invoice, if igst is mentioned then its inter and if sgst & cgst are mentioned then its intra",
        },
        totalAmount: {
          type: "number",
          description:
            "The total invoice amount including taxes and make sure this is also in INR, this will also be a non negative number, parse this as number without any formatting or anything",
        },
        exchangeRates: {
          type: "array",
          description:
            "The invoice might contain line item amounts in different currencies like USD, GBP, etc. Invoice will also contain exchange rates of these currencies against INR, that is what it should be, the exchange rates of those currencies in INR",
          items: {
            type: "object",
            properties: {
              currency: {
                type: "string",
                description: "this should be the currency e.g USD, GBP, CAD",
              },
              amount: {
                type: "number",
                description:
                  "this should be the conversion rate of the currency in INR, this should always be more than 0",
              },
            },
          },
        },
        lineItems: {
          type: "array",
          description:
            "Individual line items in the invoice, these line items will include the type of charge, the amount, the currency, etc",
          items: {
            type: "object",
            required: [
              "lineItemName",
              "totalInINR",
              "currency",
              "amountInCurrency",
            ],
            properties: {
              lineItemName: {
                type: "string",
                description: "This should be the line item itself",
              },
              totalInINR: {
                type: "number",
                description:
                  "This is the taxable amount and it should be calculated by subtracting the total of sgst, cgst and igst amounts of the line item from the total amount of the line item, please keep up to two decimal points in the calculated amount, don't do any rounding off",
              },
              currency: {
                type: "string",
                description:
                  "This is the currency of the charge mentioned in the line item, it can be anything like INR, USD, GBP, etc",
              },
              amountInCurrency: {
                type: "number",
                description:
                  "This amount should be calculated by dividing the totalInINR by the exchange rate of currency mentioned in the line item, it should be a positive number, please caluclate it rather than taking it from the invoice, the currency is INR then we don't need to calculate anything and it should be the totalInINR as is",
              },
            },
          },
        },
      },
      required: [
        "invoiceNumber",
        "date",
        "exchangeRates",
        "taxableAmount",
        "gstPercentage",
        "gstType",
        "totalAmount",
        "lineItems",
      ],
    },
  };
}
