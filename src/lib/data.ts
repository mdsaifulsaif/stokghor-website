/** All site content/data in one place. Edit here to change the copy. */

export const brand = {
  name: "StockGhor",
  phone: "+880 1700-000000",
  email: "support@stockghor.com",
  address: "Dhaka, Bangladesh",
};

export const modules: { title: string; items: string[] }[] = [
  {
    title: "Products and stock",
    items: [
      "Organise products by brand, category, sub-category and unit",
      "Opening stock, alert quantity and low-stock alerts",
      "Auto-generated barcodes and barcode sticker printing",
      "Bulk product upload from Excel (XLSX)",
      "Product analysis and tracking of damaged goods",
    ],
  },
  {
    title: "Sales and POS",
    items: [
      "Fast checkout with barcode scanning",
      "Full-screen POS counter with automatic receipt printing",
      "Sell with VAT or at dealer price",
      "See a customer's previous prices, add discounts and other charges",
      "Split payments across cash, bank and bKash accounts",
      "Sales returns and refunds",
    ],
  },
  {
    title: "Invoices, SMS and WhatsApp",
    items: [
      "16+ invoice designs — Bangla, letterhead, A5, 80mm and 58mm",
      "Delivery challan printing with your own logo, letterhead and footer",
      "Automatic SMS to customers on every sale and payment",
      "Send invoices on WhatsApp in one click",
      "SMS or WhatsApp reminders for customers with dues",
    ],
  },
  {
    title: "Purchases and suppliers",
    items: [
      "Purchase by barcode scan and see your margin instantly",
      "Product prices update automatically with each purchase",
      "Purchase returns",
      "Supplier ledger with payables and receivables",
      "Create and print price quotations",
    ],
  },
  {
    title: "Warranty, serials and RMA",
    items: [
      "Purchase and sale history for every serial/IMEI",
      "Remaining warranty days at a glance",
      "4-step RMA — receive, send to supplier, return, deliver",
      "Set the new serial when a supplier replaces a unit",
      "Full record of warranty and courier costs",
    ],
  },
  {
    title: "Service (repairs)",
    items: [
      "Print service slips with device, IMEI and issue",
      "Status: Pending, In Progress, Completed, Delivered",
      "Track advances, payments and refunds",
      "Service report — costs, collected, due and income",
    ],
  },
  {
    title: "Accounts and bookkeeping",
    items: [
      "Separate accounts for cash, bank, bKash and Nagad",
      "Transfer balances between accounts",
      "Cheque management — pending, deposited, bounced and cleared",
      "Expenses by category",
      "Track investor deposits and repayments",
    ],
  },
  {
    title: "EMI / instalments",
    items: [
      "Turn any sale into monthly or weekly instalments",
      "Advance payment and a full instalment schedule",
      "Automatic money receipt for each instalment payment",
      "Reports on overdue and paid instalments",
    ],
  },
  {
    title: "Team, payroll and attendance",
    items: [
      "Multiple users with role-based permissions",
      "Salaries added automatically each month, with payment records",
      "Attendance — check in/out, late, absent and leave",
      "Leave request approval",
      "Sales and profit reports by sales rep (SR)",
    ],
  },
  {
    title: "Online shop",
    items: [
      "Your own online shop on the oky.bd marketplace",
      "Confirmed online orders are recorded as sales automatically",
    ],
  },
  {
    title: "Reports and analysis",
    items: [
      "Business report — net profit and a full summary",
      "Sales, purchases, top products and top customers",
      "Receivables and payables reports",
      "Stock report and stock value",
      "Daily report, save as PDF or print",
    ],
  },
  {
    title: "Security and support",
    items: [
      "Role-based menus — staff only see what they're allowed to",
      "Download a ZIP backup of all your business data",
      "Regular backups and data security",
      "Ask questions right inside the app (FAQ)",
      "Phone and remote support, step-by-step user manual",
    ],
  },
];

export const marqueeA = [
  "Barcode POS", "IMEI tracking", "Warranty and RMA", "EMI instalments", "WhatsApp invoices",
  "Auto SMS", "Money receipts", "bKash and Nagad", "Stock alerts", "Attendance and payroll",
  "Cheque management", "oky.bd online shop",
];

export const marqueeB = [
  "Service slips", "Supplier ledger", "Price quotations", "Dealer pricing", "Sales with VAT",
  "Sales returns", "Role permissions", "Data backup", "Daily reports", "Net profit",
  "Stock value", "Barcode stickers", "Excel upload", "Payroll and attendance",
];

export const FEATURE_TRANSLATIONS: Record<string, string> = {
  pos: "POS sales and receipt printing",
  inventory: "Product and stock management",
  orders: "Order and delivery tracking",
  quotations: "Price quotations",
  reports: "Daily and yearly profit and loss reports",
  ledger: "Customer and supplier ledgers",
  multi_warehouse: "Multiple shops and branch transfers",
  advanced_audit: "Staff audit and activity log",
};

export function formatFeature(f: string): string {
  return FEATURE_TRANSLATIONS[f] || f;
}

export const pricing = {
  basic: {
    price: "200",
    features: [
      "POS sales and receipt printing",
      "Product and stock management",
      "Barcode generation and sticker printing",
      "Purchases and supplier ledger",
      "Invoice printing (A5, 80mm, 58mm)",
      "Basic reports",
    ],
  },
  standard: {
    price: "440",
    features: [
      "Auto SMS and WhatsApp invoices",
      "Warranty, serial/IMEI and RMA",
      "Service (repair) management",
      "EMI / instalments",
      "Accounts and bookkeeping",
      "Multiple users and role permissions",
      "Team, payroll and attendance",
    ],
  },
  custom: {
    features: [
      "Online shop and marketplace",
      "Custom features built for your business",
      "Custom invoice designs",
      "Dedicated phone and remote support",
    ],
  },
};
