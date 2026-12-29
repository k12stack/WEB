// The last day to post a board meeting's notice. Tex. Gov't Code § 551.043(a): posted for at least three business
// days before the scheduled date of the meeting. Counted as the Board and Governance Stack counts it
// (k12-stack: _gov_post_by): Monday to Friday, less the days the district is closed, with the notice up before the
// first of the three days begins. Whether a district holiday is a business day is for the district's counsel.
const DAY = 86400000;

export function isBusinessDay(t, closed = []) {
  const weekday = new Date(t).getUTCDay();
  return weekday !== 0 && weekday !== 6 && !closed.includes(t);
}

/** meeting: midnight UTC of the meeting's date. closed: midnight UTC of each day the district is closed. */
export function postBy(meeting, closed = []) {
  let day = meeting;
  for (let n = 0; n < 3; ) {
    day -= DAY;
    if (isBusinessDay(day, closed)) n += 1;
  }
  do day -= DAY; while (!isBusinessDay(day, closed));
  return day;
}
