export const DESK_URL = "https://erp.orbitsolution.site/desk/stock";
export const SITE_URL = "https://www.orbitsolution.site/";

export type DocSection = { heading: string; body: string };
export type DocModule = {
  slug: string;
  title: string;
  group: "core" | "developer";
  summary: string;
  sections: DocSection[];
};

export const modules: DocModule[] = [
  {
    slug: "accounting", title: "Accounting", group: "core",
    summary: "Manage accounts, transactions and taxes easily with OrbitERPNext.",
    sections: [
      { heading: "Chart of Accounts", body: "Your chart of accounts is a tree of ledgers grouped into Assets, Liabilities, Income, Expenses and Equity. Add child accounts to track exactly what matters to your business." },
      { heading: "Journal & Payment Entries", body: "Record payments, receipts and adjustments. Payment Entries link to invoices so outstanding balances update automatically." },
      { heading: "Taxes", body: "Set up tax templates once and apply them to sales and purchase transactions. GST and VAT reports are generated from posted entries." },
      { heading: "Financial Reports", body: "Balance Sheet, Profit & Loss, Cash Flow and General Ledger reports are always up to date and can be filtered by company, cost centre and period." },
    ],
  },
  {
    slug: "stock", title: "Stock & Inventory", group: "core",
    summary: "Track items across warehouses, batches and serial numbers with real-time valuation.",
    sections: [
      { heading: "Items & Warehouses", body: "Create Items with units of measure, prices and reorder levels. Organise Warehouses as a tree to mirror your physical locations." },
      { heading: "Stock Entries", body: "Move material between warehouses, receive goods, issue materials and record manufacturing with Stock Entry." },
      { heading: "Batches & Serial Numbers", body: "Enable batch or serial tracking per item to follow every unit from purchase to sale." },
      { heading: "Stock Reports", body: "Stock Ledger, Stock Balance and Projected Quantity reports show where every item is and what it is worth. Open the Stock workspace in the Desk to get started." },
    ],
  },
  {
    slug: "human-resource", title: "Human Resource", group: "core",
    summary: "Leave and attendance tracking, expense claims, salary and payroll, recruitment, performance and more.",
    sections: [
      { heading: "Employees", body: "Keep employee records, departments, designations and reporting lines in one place." },
      { heading: "Leave & Attendance", body: "Define leave policies, approve applications and mark attendance manually, by check-in or from biometric devices." },
      { heading: "Payroll", body: "Build salary structures, run payroll for a period and post salary slips straight to accounts." },
    ],
  },
  {
    slug: "crm", title: "CRM", group: "core",
    summary: "Track the presales process from lead capture and open opportunities to emails and calls.",
    sections: [
      { heading: "Leads", body: "Capture leads from web forms, email or manual entry and assign them to your sales team." },
      { heading: "Opportunities", body: "Convert qualified leads into opportunities, track their stage and expected value." },
      { heading: "Communication", body: "Emails, calls and notes are logged against each lead and customer for a full history." },
    ],
  },
  {
    slug: "manufacturing", title: "Manufacturing", group: "core",
    summary: "Simplify the production cycle, track material consumption, plan capacity and handle subcontracting.",
    sections: [
      { heading: "Bill of Materials", body: "Define the raw materials, operations and costs that go into each finished good." },
      { heading: "Work Orders", body: "Plan production, reserve materials and track progress through job cards and workstations." },
      { heading: "Subcontracting", body: "Send raw materials to suppliers and receive finished goods back with full stock tracking." },
    ],
  },
  {
    slug: "order-management", title: "Order Management", group: "core",
    summary: "Track order fulfilment, control stock levels, apply promotional schemes and simplify distribution.",
    sections: [
      { heading: "Quotations & Sales Orders", body: "Send quotations, convert them to sales orders and track delivery and billing status." },
      { heading: "Pricing Rules", body: "Apply discounts and promotional schemes automatically by customer, item group or quantity." },
      { heading: "Delivery", body: "Create delivery notes from sales orders and update stock as goods leave the warehouse." },
    ],
  },
  {
    slug: "asset-management", title: "Asset Management", group: "core",
    summary: "Manage assets, apply depreciation methods, and handle capitalisation and decapitalisation in one place.",
    sections: [
      { heading: "Assets", body: "Register fixed assets from purchase receipts and assign them to locations and custodians." },
      { heading: "Depreciation", body: "Choose straight-line, written-down value or manual schedules; entries post automatically." },
      { heading: "Maintenance & Movement", body: "Schedule maintenance and record transfers between locations or employees." },
    ],
  },
  {
    slug: "framework", title: "Orbit Framework", group: "developer",
    summary: "OrbitERPNext is built on a full-featured web framework in Python and JavaScript.",
    sections: [
      { heading: "DocTypes", body: "Every record type is a DocType: a model, form and list view defined in metadata." },
      { heading: "Hooks", body: "Extend behaviour with server and client hooks without modifying core code." },
    ],
  },
  {
    slug: "tutorial", title: "Tutorial", group: "developer",
    summary: "Learn the architecture by building custom apps that extend OrbitERPNext.",
    sections: [
      { heading: "Create an App", body: "Scaffold a new app, install it on your site and add your first DocType." },
      { heading: "Add Logic", body: "Write controller methods, validations and scheduled jobs for your app." },
    ],
  },
  {
    slug: "api", title: "Developer API", group: "developer",
    summary: "Build integrations and extensions for OrbitERPNext with the REST API.",
    sections: [
      { heading: "Authentication", body: "Use token-based authentication with an API key and secret generated for a user." },
      { heading: "Resources", body: "GET, POST, PUT and DELETE on /api/resource/<DocType> to read and write records." },
      { heading: "Methods", body: "Call whitelisted server methods through /api/method/<path>." },
    ],
  },
];

export const getModule = (slug: string) => modules.find((m) => m.slug === slug);
