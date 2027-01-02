import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "What K12 Stack collects, why, who helps us run it, how long we keep it, and your choices.",
};

const SECTIONS = [
  {
    id: "summary",
    title: "The short version",
    body: [
      {
        list: [
          "We don't sell your information, show ads or use tracking cookies.",
          "The website and the live demo don't ask who you are. Demo data is made up.",
          "Everybody shares one live demo. Other visitors can see what you type there until it starts over that night, so please don't enter a real person's details.",
          "If you create an account, we keep your name and email from Google or Microsoft so you can sign in, plus what you enter for your organization.",
          "The cloud pilot is not for student records. Districts that need them run K12 Stack on their own servers.",
          "Email hello@k12stack.org to see, correct, export or delete your information.",
        ],
      },
    ],
  },
  {
    id: "scope",
    title: "What this policy covers",
    body: [
      "This policy covers k12stack.org (the website), demo.k12stack.org (the live demo) and accounts and organizations created on the K12 Stack cloud pilot. Together we call these the Services. \"K12 Stack\", \"we\" and \"us\" mean the people who run them.",
      "It does not cover a copy of K12 Stack that a school district installs and runs itself. In that case the district decides what is collected and how it is used, and its own privacy policy applies.",
    ],
  },
  {
    id: "collect",
    title: "What we collect",
    body: [
      "Website. The website has no sign-in, no forms that store data, and no analytics or advertising scripts. Like any website, our host receives standard request information (IP address, browser type, the page requested and the time) to serve pages and protect against abuse. The contact form opens your own email program; we receive only what you choose to send.",
      "Live demo. When you open the demo, your browser gets an anonymous session so you can work in the demo district. We don't ask for your name or email. The demo starts with made-up records only. Everybody shares it: other visitors can see what you type or change there (a work order title, say) until the demo starts over, normally at about 3 AM Central time every night. Please don't enter a real person's name, contact details or records, your own included. The demo refuses many of them, but it can't catch everything. A practice district you set up in the demo is seen only by you.",
      "Accounts. If you sign in with Google or Microsoft, we receive your name, email address, profile picture link and an account identifier from that provider. We never see your Google or Microsoft password.",
      "Organizations. If you create an organization, we store what you and your team enter: the organization's name, its departments and job titles, staff names and work emails, approval rules, settings, and the records you create in the stacks you turn on (for example work orders, vendors, budgets, bookings and projects). Approvals and other actions are recorded in your organization's audit log, with who took them and when.",
      "Messages. If you email us, we keep the message and your address so we can reply.",
    ],
  },
  {
    id: "use",
    title: "How we use it",
    body: [
      {
        list: [
          "To run the Services: sign you in, keep your organization's records, and show them to the people you allow.",
          "To keep the Services secure: prevent abuse, investigate problems and keep audit records.",
          "To answer your questions and tell you about changes that affect your account.",
          "To improve K12 Stack, using what you tell us and anonymous, aggregate measures (for example, how many people are trying the demo). We don't read your organization's records to do this.",
        ],
      },
      "We don't sell or rent personal information, use it for advertising, or build profiles of you.",
    ],
  },
  {
    id: "students",
    title: "Student records and sensitive information",
    body: [
      "The cloud pilot is for operations data: facilities, purchasing, finance, rentals and construction. It is not designed for student education records, student or staff health information, Social Security numbers, or payment card numbers. Please don't load them.",
      "Districts that need to keep student or other sensitive records in K12 Stack install it on their own servers, where those records stay under the district's control and its own policies, including its obligations under FERPA and Texas law.",
    ],
  },
  {
    id: "separation",
    title: "How organizations are kept apart",
    body: [
      "Many organizations share the cloud pilot's database. Each organization's records are tagged with that organization, and the database itself refuses to show or change another organization's records, in every screen, report and server function. Inside an organization, roles decide who can see and approve what.",
    ],
  },
  {
    id: "sharing",
    title: "Who helps us run the Services",
    body: [
      "We use a small number of service providers. They process information only to provide their service to us:",
      {
        list: [
          "Supabase: our database and sign-in service (hosted in the United States).",
          "Vercel: hosts the website and the app.",
          "Google and Microsoft: only if you choose to sign in with them.",
          "Google Fonts: serves the website's typefaces, which means Google receives your browser's request for them.",
          "GoDaddy: our domain name and DNS.",
          "GitHub: hosts K12 Stack's source code. Your organization's data is not stored there.",
        ],
      },
      "Within your organization, the people you add can see what their roles allow. We may also disclose information when the law requires it, to protect the safety and security of the Services or their users, or as part of a transfer of the project to a successor that agrees to this policy.",
      "Public bond dashboard. If your organization turns on its public bond dashboard, anyone can see the program and project totals it shows. It shows totals only, never individual records or people.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: [
      {
        list: [
          "The live demo starts over every night, normally at about 3 AM Central time. From then on visitors can't open what was typed that day, and it's deleted soon after. A practice district is deleted the same way.",
          "Account and organization records are kept while the account or organization is active. When an organization asks us to close it, we delete its records within 30 days, except where we must keep something by law.",
          "Audit log entries are kept as long as the organization's records, so they can't be quietly changed or removed.",
          "Our providers' standard request logs are kept according to their own policies.",
        ],
      },
    ],
  },
  {
    id: "choices",
    title: "Your choices",
    body: [
      "You can ask to see, correct, export or delete your information by emailing hello@k12stack.org. An organization's owner can export its records and ask us to close the organization. If your district added you to its organization, some requests are best made to the district, because it decides what its organization keeps.",
      "We'll confirm the request comes from you or your organization before acting on it, and we'll answer within 30 days.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: [
      "The website uses no cookies of its own. The app stores a sign-in session in your browser's local storage so you stay signed in (or stay the same person in the demo) between visits. In the demo it also keeps the last to-do list you saw, so the page opens quickly next time. Choosing another person removes that list. The app also remembers the language you choose. If the connection drops while a student is writing an assignment, the words stay in that browser until the school has them or they're deleted. Signing out, or someone else signing in there, removes them. When a teacher opens a class for picture sign-in, that browser keeps a code that shows the class's pictures. The code stops working when the class closes. Clearing your browser's site data signs you out. We don't use tracking or advertising cookies.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "All traffic uses HTTPS. Our database provider encrypts data at rest. Access is limited by organization and role, every write goes through server rules, and each organization's audit log is chained so changes can't be hidden. A district's backups are locked with keys only the district holds before they leave our servers. They go only to places the district set up and a second person there approved, such as the district's own computer or storage, or to the district staff allowed to download them. No system is perfectly secure; if we learn of a breach that affects your information, we'll tell you without unreasonable delay.",
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      "The Services are for school district staff and the people who work with them. They are not directed to children, and we don't knowingly collect personal information from children under 13. If you think a child has given us information, email us and we'll delete it.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "If we change this policy, we'll post the new version here and update the date at the top. If a change materially affects how we use information you've already given us, we'll tell account owners by email before it takes effect.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      "K12 Stack is operated by its owner, Thomas D. Lawing, who is responsible for this policy.",
      SITE.mailingAddress
        ? `Postal address: ${SITE.mailingAddress}. Email hello@k12stack.org with any question about privacy.`
        : "Email hello@k12stack.org with any question about privacy.",
      "Security: report a vulnerability or a suspected incident to security@k12stack.org.",
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="December 29, 2026"
      intro="K12 Stack exists so school districts can own and control their systems and their data. This policy explains, in plain language, what we collect when you use the K12 Stack website, the live demo and the cloud pilot, and what we do with it."
      sections={SECTIONS}
      other={{ href: "/terms", label: "Terms of Service" }}
    />
  );
}
