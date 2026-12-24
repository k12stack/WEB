// What a K12 Stack district's staff can do with the software. It describes the software only, never pay, benefits or
// culture. Each line was checked against k12stack/k12-stack at 6410e87: app/me/me.js and app/pages/campus.js (pay stubs,
// leave), elevate.js and elevate-growth.js (growth plan), learning.js (classes and grading), staff-courses.js (training).
const DAY = [
  ["See your pay", "Open your pay stubs and see when the next payday is."],
  ["Take time off", "Ask for leave, see what you have left and follow each request."],
  ["Grow at your own pace", "Keep a growth plan with your goals and the learning you’ve done. It scores no one."],
  ["Teach and grade", "Teachers run their classes, collect work and grade it in one place."],
  ["Train on your phone", "Take your district’s short courses on your phone, from start to finish."],
];

export default function WorkHere({ className = "" }) {
  return (
    <section className={`panel p-6 md:p-10 ${className}`} aria-labelledby="work-here">
      <h2 id="work-here" className="font-display text-2xl md:text-3xl font-bold">What it’s like to work here</h2>
      <p className="mt-3 max-w-2xl text-steel-300">
        One sign-in for the stacks your district turns on. These are some of the things staff can do with K12 Stack. What you
        see depends on your job and your district.
      </p>
      <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {DAY.map(([t, d]) => (
          <li key={t} className="border-t border-[var(--hairline)] pt-4">
            <h3 className="font-display text-lg font-semibold">{t}</h3>
            <p className="mt-1 text-steel-300">{d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
