import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SHOW_DEMO, SITE } from "@/lib/site";
import Support from "@/components/Support";

import {
  Hero,
  FlowScene,
  RulesReplay,
  Showcases,
  MoreStacks,
  MissionReveal,
  NextLayers,
} from "@/components/home/Scenes";

const PROBLEMS = [
  {
    t: "Rented, not owned",
    d: "Most districts lease their operations software year after year. Prices rise, contracts renew, and the district never owns what it pays for.",
  },
  {
    t: "A dozen systems that don't talk",
    d: "Purchasing, finance, maintenance, rentals, construction and HR each live in a separate product. Staff re-key the same data and reconcile it by hand.",
  },
  {
    t: "Rules enforced by memory",
    d: "Procurement thresholds, approval limits and separation of duties depend on people catching mistakes, and audit findings show up after the money is spent.",
  },
  {
    t: "Data locked in someone else's system",
    d: "Your records sit in a vendor's format on a vendor's server. Leaving means a costly migration, so districts stay.",
  },
];

const FREE = [
  {
    t: "Your copy, your rules",
    d: "Run it on your own servers or your own cloud account. Set approvals, limits and inspections to match board policy.",
  },
  {
    t: "Your data stays yours",
    d: "One district's records never mix with another's, and nothing sits in a vendor's format.",
  },
  {
    t: "Your AI, your key",
    d: "Connect your own AI provider. Before text goes to an outside AI service, a filter replaces personal details such as names, emails and ID numbers. No filter catches everything. AI only drafts: people approve.",
  },
  {
    t: "What costs money",
    d: "Your own hosting and your own AI usage. If we ever offer hosting or support, we'll publish the price before it applies.",
  },
];

const OPEN = [
  { t: "Tell us what's broken", d: "Open an issue in plain English. No coding required." },
  { t: "Suggest a better way", d: "Start a discussion about the workflow you wish you had." },
  { t: "Share your story", d: "How your team runs work orders, rentals or bonds today, and what it costs you." },
];

const BELIEFS = [
  {
    t: "Districts should own their systems",
    d: "Open code the district can run, change and keep. No per-seat license and no lock-in. The data stays the district's.",
  },
  {
    t: "Built by the people who run operations",
    d: "Designed by school operations leaders around the work as it really happens: the approvals, the audits and the board meeting.",
  },
  {
    t: "Your district decides who runs each part",
    d: "Every district is organized differently. Assign each stack to the department that runs that work, and change it whenever your organization changes.",
  },
  {
    t: "What one district builds, every district gets",
    d: "Improvements are shared. A fix made for one district's workflow is available to the next one free.",
  },
];

// Who gets what on day one. Checked against k12stack/k12-stack: 0380 (dashboards), 0550 to 0553 (students and families),
// 0500 (starting a district, sign-ups closed), 0354 (two System Architects), 0575 (My job and Staffing) and 0590 to 0592
// (choosing who gets work, the next step, drawing and voice comments).
const EVERYONE = [
  {
    t: "Every employee",
    d: "A dashboard for each job, with the district's goals and the measures under each one. A person's own numbers are shown only to them, and no one is ranked. My job shows your own contract, job description, years of service and place on the pay plan, once Human Resources has added them.",
  },
  {
    t: "Supervisors",
    d: "Under Staffing, say who you want back next year and ask for a new position. Human Resources reviews both.",
  },
  {
    t: "Teachers",
    d: "Give work to the whole class or only to the students who need it, and open the next step when they finish the one before or reach a score. Draw on the pages they turn in, or record a comment of up to three minutes.",
  },
  {
    t: "Students and families",
    d: "Students see their classes, assignments, grades, books and calendar. Parents see each child's grades, attendance, fees and lunch money, and can write to teachers. They can use the web or the iPhone app, which is still in testing. Payments are practice only: no real money moves, and no card is asked for.",
  },
  {
    t: "A district getting started",
    d: "Start with one stack and add more when you're ready. In the demo you can set up a practice district with made-up data, and it's deleted after seven days. Sign-ups for real districts are closed for now.",
  },
  {
    t: "The people who set it up",
    d: "A district keeps at least two System Architects, with the superintendent as a backup, so one person leaving doesn't lock everyone out. They set things up and approve nothing.",
  },
];

// The classroom, in two parts: what runs in the demo today, and what is built and switched off. Checked against k12stack/k12-stack
// at c9e9e499: 0680 to 0686 (the first part), 0683, 0687, 0688, 0690, 0692 and 0694 (the second).
const CLASSROOM = [
  {
    t: "District tests",
    d: "Write a test once and give it to every class. Results come back by campus, class, TEKS and question, and groups with fewer than five marked papers stay hidden.",
  },
  {
    t: "Master courses",
    d: "Keep one course that classes follow. When it changes, they get the change, and anything a teacher made their own stays theirs.",
  },
  {
    t: "Group work",
    d: "Put students in groups, get one piece of work back and grade it once. A student can still get a different score.",
  },
  {
    t: "Falling behind",
    d: "See which students may need a hand, with the reasons in plain words: work missing or late, a low or falling average, days absent. It makes no risk score and no prediction.",
  },
  {
    t: "Easy for everyone",
    d: "Before a teacher saves, K12 Stack points out what would help, like words for a picture. Students and families can have class pages read aloud by a voice already on their device.",
  },
  {
    t: "In Spanish",
    d: "Students and families can switch their pages to Spanish on the website, and teachers can switch Teaching and Learning. What people write stays as they wrote it. A native speaker hasn't checked the Spanish yet.",
  },
  {
    t: "When the connection drops",
    d: "If a student is writing on a page that's already open, the words stay in that browser. If they pressed Turn it in, the work goes in when there's a connection and that page is open. If they didn't, it isn't turned in. Quizzes and turning in group work need a connection.",
  },
];

// What is switched off, and what no district can use yet: five server functions of the classroom release aren't installed
const CLASSROOM_LATER = [
  {
    h: "Built, and off until a district turns it on",
    p: "Neither of these has been tried in a real district yet.",
    list: [
      {
        t: "Messages across two languages",
        d: "A teacher and a parent can read each other's messages in English or Spanish, in browsers that can translate on the computer itself. The words aren't sent out, and what was written stays above.",
      },
      {
        t: "Picture sign-in",
        d: "The youngest classes can open today's work with a picture or a badge, with no email and no password. It stays off until a district turns it on and writes down who at counsel agreed, and K12 Stack can't check that they did. Children can't send in drawings, photos or recordings in a real district yet, because that part of the server isn't installed. The demo shows it with made-up children.",
      },
    ],
  },
  {
    h: "Built, and not ready to use yet",
    p: "No district can use these four yet, whatever its settings say. The parts of K12 Stack's server that run them aren't installed, and none has been tried with another company's service.",
    list: [
      {
        t: "First drafts for teachers",
        d: "A teacher asks AI for quiz questions, a rubric or feedback, then reads it, changes it and saves it. It uses the district's own key or model, and gives no score. K12 Stack doesn't send a student's work, though anything a teacher types or pastes in is sent.",
      },
      {
        t: "A copy for each student",
        d: "Once a district connects its own Google or Microsoft account, each student gets a copy of a file. It's kept in the teacher's drive and closes to changes when it's turned in.",
      },
      {
        t: "Keep your student system",
        d: "Class lists load by themselves each night, and averages go back over OneRoster, so teachers don't type grades twice. No student names are sent. Putting averages in a file doesn't need the missing part.",
      },
      {
        t: "Outside tools",
        d: "Classes open the learning tools a district approves. A tool gets a made-up code in place of a student's name unless the district allows more. It's built to the LTI 1.3 standard.",
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* The problem */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Districts pay too much for software they don&rsquo;t control.
            </h2>
            <p className="text-lg text-fg-secondary">
              The work that keeps schools open (paying vendors, fixing buildings, renting gyms,
              building new campuses) runs on fragmented, rented systems. That costs money, time and
              trust.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {PROBLEMS.map((p) => (
              <div key={p.t} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{p.t}</h3>
                <p className="mt-2 text-fg-secondary">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* It's free */}
      <section id="free" className="py-20 md:py-28 border-t border-line">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Free. Not a trial. Not a tier.
            </h2>
            <p className="text-lg text-fg-secondary">
              K12 Stack costs nothing to download, run or change. There is no per-seat license, no renewal
              clock and no feature locked behind a plan.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {FREE.map((p) => (
              <div key={p.t} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{p.t}</h3>
                <p className="mt-2 text-fg-secondary">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built in the open */}
      <section id="open" className="py-20 md:py-28 border-t border-line">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] items-start">
          <div>
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Built in the open. Improved by districts.
            </h2>
            <p className="mt-5 text-lg text-fg-secondary">
              Every line of K12 Stack is on GitHub under the {SITE.license} license. Read it, run it, change it.
              When a district fixes something, every district gets the fix.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className={buttonVariants({ size: "lg" })}>
                Open the repository
              </a>
              <Link href="/community" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Join the community
              </Link>
            </div>
          </div>
          <ul className="space-y-6">
            {OPEN.map((p) => (
              <li key={p.t} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{p.t}</h3>
                <p className="mt-2 text-fg-secondary">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FlowScene />
      <RulesReplay />
      <Showcases />
      <MoreStacks />

      {/* The classroom */}
      <section id="classroom" className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            The classroom, all in one place.
          </h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {CLASSROOM.map((c) => (
              <div key={c.t} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{c.t}</h3>
                <p className="mt-2 text-fg-secondary">{c.d}</p>
              </div>
            ))}
          </div>
          {CLASSROOM_LATER.map((g) => (
            <div key={g.h}>
              <h3 className="mt-16 max-w-3xl text-2xl font-bold tracking-[-0.01em] text-fg md:text-3xl">{g.h}</h3>
              <p className="mb-10 mt-3 max-w-3xl text-fg-secondary">{g.p}</p>
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {g.list.map((c) => (
                  <div key={c.t} className="border-t border-line pt-6">
                    <h4 className="text-xl font-semibold text-fg">{c.t}</h4>
                    <p className="mt-2 text-fg-secondary">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* A place for each person */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap">
          <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            A place for everyone in the district.
          </h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {EVERYONE.map((e) => (
              <div key={e.t} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{e.t}</h3>
                <p className="mt-2 text-fg-secondary">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MissionReveal />

      {/* What we believe */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            Four commitments behind every line of code.
          </h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {BELIEFS.map((b) => (
              <div key={b.t} className="border-t border-line pt-6">
                <h3 className="text-2xl font-semibold text-fg">{b.t}</h3>
                <p className="mt-2 text-fg-secondary">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NextLayers />

      {/* What owning your software looks like */}
      <section className="py-20 md:py-28">
        <div className="wrap max-w-3xl">
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            What owning your software looks like.
          </h2>
          <div className="mt-6 space-y-4 text-lg text-fg-secondary">
            <p>
              Picture a maintenance director whose work-order system is a contract renewal, not a tool. Every
              change is a change request. Every report is a vendor ticket. The data sits in someone else&rsquo;s
              format.
            </p>
            <p>
              Now picture the same director with K12 Stack. The district runs its own copy. The rules for
              approvals and inspections match board policy because the district set them. A new report is a
              setting, not a purchase order. And when the district next door builds a better cleanliness
              inspection, it shows up for everyone.
            </p>
            <p>
              That&rsquo;s the seed. A district plants it, shapes it to how it works, and grows it with the
              districts around it. The money that used to go to renewals goes back to classrooms.
            </p>
          </div>
          <p className="mt-6 text-sm text-fg-secondary">An illustration, not a real district.</p>
        </div>
      </section>

      {!SHOW_DEMO && (
        <section id="support" className="border-t border-line py-20 md:py-28">
          <div className="wrap">
            <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Help the next district find it.
            </h2>
            <Support />
          </div>
        </section>
      )}

      {/* Call to action */}
      <section className="pb-28">
        <div className="wrap">
          <div className="rounded-md border border-line bg-surface-subtle p-10 text-center md:p-16">
            {SHOW_DEMO ? (
              <>
                <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
                  Want to plant it first?
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-fg-secondary">
                  We&rsquo;re looking for a small number of districts to pilot K12 Stack once it&rsquo;s ready
                  for real data. Tell us which stacks matter to you.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/contact" className={buttonVariants({ size: "lg" })}>
                    Pilot K12 Stack
                  </Link>
                  <Link href="/community" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                    Join the community
                  </Link>
                  <Link href="/stacks" className={buttonVariants({ variant: "ghost", size: "lg" })}>
                    Try the live demo
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
                  Want it? Copy the repository.
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-fg-secondary">
                  No sign-up and no sales call. Fork or download the code, run it on your own servers and change
                  what you need. It&rsquo;s still in development, so test with made-up data, not real records.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className={buttonVariants({ size: "lg" })}>
                    Get the code on GitHub
                  </a>
                  <Link href="/community" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                    Join the community
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
