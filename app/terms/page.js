import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Terms of Service",
  description: "The terms for using the K12 Stack website, live demo and cloud pilot.",
};

const SECTIONS = [
  {
    id: "agreement",
    title: "Agreement",
    body: [
      "These terms apply to k12stack.org (the website), demo.k12stack.org (the live demo) and accounts and organizations on the K12 Stack cloud pilot. Together we call these the Services. \"K12 Stack\", \"we\" and \"us\" mean Thomas D. Lawing, who operates them. By using the Services you agree to these terms and to our Privacy Policy.",
      "If you create an organization or accept these terms for a school district or other entity, you confirm you are authorized to do so, and \"you\" includes that entity.",
    ],
  },
  {
    id: "services",
    title: "What the Services are",
    body: [
      {
        list: [
          "The website and its free tools, templates and references.",
          "The live demo: a synthetic school district that everybody explores together. Other visitors can see what you type or change there until the demo starts over, normally every night. Don't enter a real person's details.",
          "The cloud pilot: sign in with Google or Microsoft, create an organization, and turn on the stacks you want. New organizations are paused until K12 Stack is ready for real data; people in an existing organization can still sign in. The pilot is offered free while K12 Stack is being built, and features may change.",
        ],
      },
      "K12 Stack's source code is free and available at github.com/k12stack/k12-stack under the GNU Affero General Public License v3.0 (AGPL-3.0). That license, not these terms, covers your use of the code. These terms cover the hosted Services.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and organizations",
    body: [
      "You sign in with a Google or Microsoft account and are responsible for keeping it secure. Tell us right away at hello@k12stack.org if you think someone has used your account without permission.",
      "The person who creates an organization is its owner. Owners decide who joins and what roles they have, and they're responsible for removing access when someone leaves.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: [
      "You agree not to:",
      {
        list: [
          "Load student education records, health information, Social Security numbers, payment card numbers or other sensitive personal information into the cloud pilot or the demo.",
          "Try to see or change another organization's data, or test, probe or get around the Services' security, except through a coordinated disclosure to hello@k12stack.org.",
          "Disrupt or overload the Services, including with automated tools that create large numbers of sessions.",
          "Use the Services to break the law, infringe others' rights, or send spam or malware.",
          "Resell the hosted Services or present them as your own product.",
        ],
      },
    ],
  },
  {
    id: "your-data",
    title: "Your data",
    body: [
      "You own the records your organization puts into the Services. You give us permission to store, process and display them only as needed to run the Services for you and as described in our Privacy Policy.",
      "You can export your organization's records, and you can ask us to close your organization and delete them. We don't sell your data or use it for advertising.",
      "You're responsible for having the right to put your data into the Services and for following the laws and policies that apply to it, including your district's records retention schedule and its obligations under the Texas Public Information Act.",
    ],
  },
  {
    id: "references",
    title: "Tools, templates and references",
    body: [
      "The calculators, templates, checklists and summaries of laws and policies on the website are general information to help you get started. They are not legal, financial or professional advice. Laws and board policies change, and your district's own policy controls. Check the official source, and your counsel, before relying on them.",
      "The rules built into the stacks (approval limits, procurement thresholds, construction rules) are configurable starting points. Your organization is responsible for setting them to match its own policies.",
    ],
  },
  {
    id: "third-parties",
    title: "Other services",
    body: [
      "The Services rely on providers such as Supabase, Vercel, Google and Microsoft, and link to outside sites such as the Texas Education Agency and the Texas Legislature. Those services have their own terms, and we're not responsible for them.",
    ],
  },
  {
    id: "changes",
    title: "Changes and availability",
    body: [
      "The Services are being actively developed. We may add, change or remove features, and the pilot may have interruptions. We'll give organization owners reasonable notice by email before discontinuing the cloud pilot, so they can export their records.",
      "We may update these terms. We'll post the new version here with a new date, and email organization owners about material changes before they take effect. Continuing to use the Services after that means you accept the updated terms.",
    ],
  },
  {
    id: "ending",
    title: "Ending use",
    body: [
      "You can stop using the Services at any time and ask us to close your organization. We may suspend or end access for anyone who breaks these terms or puts the Services or other users at risk. Where we can, we'll tell you first and give you a chance to export your records.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: [
      "The Services are provided \"as is\" and \"as available\", free of charge, without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement, to the extent the law allows. We don't promise the Services will be uninterrupted or error-free. Keep your own copies of records you need.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: [
      "To the extent the law allows, K12 Stack and its operator are not liable for indirect, incidental, special, consequential or punitive damages, or for lost data, profits or revenue, arising from your use of the Services. Our total liability for any claim about the Services is limited to $100.",
      "Nothing in these terms waives or limits any immunity or protection available to a school district or other governmental entity under Texas law.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    body: [
      "These terms are governed by the laws of the State of Texas, without regard to its conflict-of-law rules. Any dispute will be resolved in the state or federal courts located in Texas, unless the law requires otherwise.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      "K12 Stack is operated by its owner, Thomas D. Lawing.",
      SITE.mailingAddress
        ? `Notices: ${SITE.mailingAddress}. Email hello@k12stack.org with any question about these terms.`
        : "Send notices and any question about these terms to hello@k12stack.org.",
      "Security: report a vulnerability or a suspected incident to security@k12stack.org.",
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="December 24, 2026"
      intro="These terms explain the rules for using K12 Stack's website, live demo and cloud pilot. We've written them in plain language. Please read them, along with our Privacy Policy."
      sections={SECTIONS}
      other={{ href: "/privacy", label: "Privacy Policy" }}
    />
  );
}
