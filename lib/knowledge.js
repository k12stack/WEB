// =============================================================
//  KNOWLEDGE PAGE CONTENT (/tools)
//  Free tools, downloadable templates, a Texas rules quick
//  reference and working checklists. Citations are a starting
//  point: always check the statute and your board policy.
// =============================================================

export const TOOLS = [
  { href: "/tools/public-information", name: "Public Information Act Deadlines", desc: "The 10- and 15-business-day deadlines for a records request, skipping Texas holidays and your board's nonbusiness days.", tag: "Records" },
  { href: "/tools/procurement", name: "Procurement Planner", desc: "Which purchasing methods Texas law allows, and the date the solicitation has to go out to make your board meeting.", tag: "Purchasing" },
  { href: "/tools/software-cost", name: "Software True Cost", desc: "Five-year cost of your operations software, cost per student, and where two systems do the same job.", tag: "Budget" },
  { href: "/tools/resources", name: "Resource Library", desc: "A searchable library of Texas K-12 operations references.", tag: "Library" },
];

// Files live in public/templates. They are the same templates the platform's bulk import uses,
// so a district can start organizing its data today.
export const DOWNLOADS = [
  {
    href: "/templates/k12-stack-import-templates.xlsx",
    name: "Operations data workbook",
    format: "Excel",
    desc: "One sheet per kind of record, with a How to use sheet, required columns in yellow, help on every header, dropdowns and an example row.",
  },
  {
    href: "/templates/k12-stack-csv-templates.zip",
    name: "CSV template pack",
    format: "ZIP of 17 CSV files",
    desc: "The same templates as plain CSV files, one per kind, for districts that export from another system.",
  },
];

export const TEMPLATE_KINDS = [
  ["Org chart", "Board, superintendent, chiefs and departments, and who reports to whom."],
  ["Job titles and roles", "Each title's level and what it may approve."],
  ["People", "Staff, their department, title and supervisor."],
  ["Approval paths", "Who approves what, by amount, for each kind of request."],
  ["Settings", "District thresholds and defaults, each with its policy basis."],
  ["Vendors and contracts", "Vendor records, contract terms, ceilings and end dates."],
  ["Budgets", "Operating budget lines by account code."],
  ["Assets and inspections", "Equipment by campus, preventive maintenance and inspection points."],
  ["Inventory", "Stocked items, bins and reorder points."],
  ["Venues, blackouts and bookings", "Rentable spaces, rates, district-use dates and reservations."],
  ["Capital projects and budgets", "Bond projects and their budgets by cost code and funding source."],
];

// Plain-language summaries. Each links to the official source.
export const TEXAS_RULES = [
  {
    area: "Purchasing",
    rule: "Competitive procurement",
    cite: "Tex. Educ. Code § 44.031(a)",
    url: "https://statutes.capitol.texas.gov/Docs/ED/htm/ED.44.htm#44.031",
    summary:
      "Purchases of goods and services, other than produce or vehicle fuel, valued at $100,000 or more in the aggregate over a 12-month period must use one of the methods the statute lists, such as competitive bids, competitive sealed proposals or a purchasing cooperative. The limit was $50,000 until S.B. 1173 raised it on September 1, 2025.",
  },
  {
    area: "Construction",
    rule: "Change orders",
    cite: "Tex. Educ. Code § 44.0411",
    url: "https://statutes.capitol.texas.gov/Docs/ED/htm/ED.44.htm#44.0411",
    summary:
      "The board may delegate authority to approve change orders. On a contract of $1 million or more, change orders may not raise the original price by more than 25 percent.",
  },
  {
    area: "Construction",
    rule: "Delivery methods",
    cite: "Tex. Gov't Code ch. 2269",
    url: "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.2269.htm",
    summary:
      "The methods a district may use to buy construction services, including competitive sealed proposals, construction manager at risk, design-build and job order contracting.",
  },
  {
    area: "Construction",
    rule: "Retainage",
    cite: "Tex. Gov't Code §§ 2252.032–.033",
    url: "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.2252.htm",
    summary:
      "On public works contracts of $400,000 or more, retainage is capped at 10 percent, or 5 percent on contracts of $5 million or more, and must be released after completion unless there is a bona fide dispute.",
  },
  {
    area: "Finance",
    rule: "Prompt payment",
    cite: "Tex. Gov't Code § 2251.021",
    url: "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.2251.htm",
    summary:
      "A payment is overdue on the 31st day after the later of delivery, completion of the service or receipt of the invoice. Overdue payments accrue interest.",
  },
  {
    area: "Finance",
    rule: "Accounting and reporting",
    cite: "TEA Financial Accountability System Resource Guide",
    url: "https://tea.texas.gov/finance-and-grants/financial-accountability/financial-accountability-system-resource-guide",
    summary:
      "The state's rules for the chart of accounts, budgeting, purchasing and financial reporting that every Texas district follows.",
  },
  {
    area: "Records",
    rule: "Public information",
    cite: "Tex. Gov't Code ch. 552",
    url: "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.552.htm",
    summary:
      "District records are open to the public on request unless an exception applies. Systems should make records easy to find and produce.",
  },
  {
    area: "Records",
    rule: "Records retention",
    cite: "TSLAC Local Schedule SD",
    url: "https://www.tsl.texas.gov/slrm/localretention/schedule_sd",
    summary:
      "How long a school district must keep each kind of record before it may be destroyed. Use it with Local Schedule GR for records common to all local governments.",
  },
  {
    area: "Safety",
    rule: "Emergency plan and safety audit",
    cite: "Tex. Educ. Code § 37.108",
    url: "https://statutes.capitol.texas.gov/Docs/ED/htm/ED.37.htm#37.108",
    summary:
      "Each district adopts a multihazard emergency operations plan and conducts a safety and security audit at least once every three years. The Texas School Safety Center publishes the toolkits.",
  },
];

export const CHECKLISTS = [
  {
    title: "Before you renew a software contract",
    who: "CFO, CTO, Purchasing",
    items: [
      "Can we export all of our data, in a standard format, at any time and at no charge?",
      "What is the price escalator, and what did we actually pay over the last three years?",
      "Who owns the data and any configuration we built? What happens to it if we leave?",
      "Is there a signed student data privacy agreement (for example, the Texas Student Privacy Alliance DPA)?",
      "Does it use our single sign-on, and can we turn off access the day someone leaves?",
      "Does it keep an audit log we can read, and who can change it?",
      "How many other systems re-key data from this one, and could one platform replace several?",
    ],
  },
  {
    title: "Getting your data ready to move",
    who: "COO, CTO, department heads",
    items: [
      "Load in order: org chart, job titles, people, then the org chart again to set department heads.",
      "Write down each approval path as it really works today, with dollar amounts.",
      "List every district setting and the board policy or statute behind it.",
      "Export vendors and contracts with end dates and not-to-exceed amounts.",
      "Clean duplicates before loading: one vendor, one person, one asset per record.",
      "Check a file before loading it. Every row should pass before anything is saved.",
    ],
  },
  {
    title: "A bond program the public can trust",
    who: "COO, construction, communications",
    items: [
      "Report by proposition: what voters approved, what was sold, budgeted, committed and spent.",
      "Keep contingency visible, and show every change order against it.",
      "Bring any project budget increase to the board before it is spent.",
      "Pay contractors on time, and track retainage held and released.",
      "Publish a public dashboard with totals only, updated from the same records staff use.",
      "Send a monthly report to the board from the system, not from a spreadsheet.",
    ],
  },
];
