// Market-readiness gates. K12 Stack is ready to promote when every gate is done.
// A gate is "done" only when its acceptance test in the audit work order has passed.
// Edit `done` here as gates close; the dashboard reads this file.
export const GATES = [
  { id: "truth", label: "Website tells the truth", detail: "Open-source, pricing and status claims match what exists. License chosen.", tasks: "T-01, T-03, T-09", done: false },
  { id: "operator", label: "Operator named", detail: "Terms and Privacy name the operator, an address and a security contact.", tasks: "T-02", done: false },
  { id: "green", label: "Main is green and protected", detail: "Production ships only commits whose tests passed.", tasks: "T-04, T-05", done: false },
  { id: "schema", label: "Database matches the repository", detail: "All migrations applied from CI; no drift.", tasks: "T-06, T-07", done: false },
  { id: "split", label: "Pilot separate from demo", detail: "Own database and deployment; anonymous sign-in off.", tasks: "T-08", done: false },
  { id: "plans", label: "Paid plans and a tested restore", detail: "Backups on, no pausing, commercial use allowed, one restore timed.", tasks: "T-28, T-17", done: false },
  { id: "pentest", label: "Independent security test", detail: "Cross-district functions reviewed; outside test with no open high findings.", tasks: "T-10", done: false },
  { id: "hrdata", label: "Data notice, one-year deletion, self-delete", detail: "Shown at sign-up, enforced by the database, tested.", tasks: "T-29", done: false },
  { id: "harden", label: "Browser and abuse hardening", detail: "Strict content policy, pinned scripts, rate limits, authenticated jobs.", tasks: "T-11, T-12, T-13, T-18", done: false },
  { id: "watch", label: "Monitoring and incident plan", detail: "Alerts, status page, written response plan.", tasks: "T-17, T-19", done: false },
  { id: "access", label: "Accessible and mobile", detail: "No serious accessibility issues; core workflows work on a phone.", tasks: "T-21, T-22", done: false },
  { id: "entity", label: "Entity owns it; second reviewer named", detail: "Formed or partnered before any pilot. Money changes need the reviewer.", tasks: "T-30", done: false },
  { id: "district", label: "One outside district finishes a pilot", detail: "A signed data agreement and one workflow run end to end.", tasks: "Section 5", done: false },
];
