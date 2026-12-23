export function buildContributionWeeks(contributions) {
  if (!contributions?.length) return [];

  const weeks = [];
  let week = [];
  const first = new Date(`${contributions[0].date}T12:00:00`);
  const pad = first.getDay();

  for (let i = 0; i < pad; i += 1) {
    week.push(null);
  }

  for (const day of contributions) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  return weeks;
}

function lastDayInWeek(week) {
  for (let i = week.length - 1; i >= 0; i -= 1) {
    if (week[i]) return week[i];
  }
  return null;
}

export function monthLabelForWeek(week, weekIndex, weeks, shownMonths) {
  const day = week.find(Boolean);
  if (!day) return "";

  const date = new Date(`${day.date}T12:00:00`);
  const key = `${date.getFullYear()}-${date.getMonth()}`;

  if (weekIndex === 0) {
    shownMonths.add(key);
    return date.toLocaleString("en-US", { month: "short" }).toLowerCase();
  }

  const prevDay = lastDayInWeek(weeks[weekIndex - 1]);
  if (!prevDay) return "";

  const prevDate = new Date(`${prevDay.date}T12:00:00`);
  const prevKey = `${prevDate.getFullYear()}-${prevDate.getMonth()}`;

  if (key !== prevKey && !shownMonths.has(key)) {
    shownMonths.add(key);
    return date.toLocaleString("en-US", { month: "short" }).toLowerCase();
  }

  return "";
}