const dayMs = 86400000;
const dateKey = (time) => new Date(time).toISOString().slice(0, 10);

export function buildCalendar(payload, today = dateKey(Date.now())) {
  if (!Array.isArray(payload?.contributions))
    throw new Error("Missing contribution history");
  const end = Date.parse(today + "T00:00:00Z");
  const start = end - 364 * dayMs;
  const offset = new Date(start).getUTCDay();
  const counts = new Map();
  for (const { date, count } of payload.contributions) {
    if (
      /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      date <= today &&
      Number.isSafeInteger(count) &&
      count >= 0
    )
      counts.set(date, count);
  }
  if (!counts.size) throw new Error("Empty contribution history");
  const days = Array.from({ length: 365 }, (_, index) => {
    const date = dateKey(start + index * dayMs);
    return {
      date,
      count: counts.get(date) ?? null,
      column: Math.floor((index + offset) / 7) + 1,
      row: ((index + offset) % 7) + 1,
    };
  });
  const months = [];
  const format = new Intl.DateTimeFormat("en", {
    month: "short",
    timeZone: "UTC",
  });
  for (const day of days) {
    if (day.date.endsWith("-01") || day === days[0]) {
      if (months.length && day.column - months.at(-1).column < 3) months.pop();
      months.push({
        column: day.column,
        label: format.format(new Date(day.date)),
      });
    }
  }
  let longest = 0,
    run = 0,
    previous;
  for (const date of [...counts.keys()].sort()) {
    const time = Date.parse(date);
    if (time - previous !== dayMs) run = 0;
    run = counts.get(date) > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    previous = time;
  }
  let current = 0;
  let cursor = counts.get(today) ? end : end - dayMs;
  while (counts.get(dateKey(cursor)) > 0) {
    current++;
    cursor -= dayMs;
  }
  const covered = days.every((day) => day.count !== null);
  // Keep partial or missing periods distinct from confirmed zero activity.
  const periods = Array.from({ length: 12 }, (_, i) => {
    const slice = days.slice(
      Math.floor((i * days.length) / 12),
      Math.floor(((i + 1) * days.length) / 12),
    );
    return slice.every((d) => d.count !== null)
      ? slice.reduce((sum, d) => sum + d.count, 0)
      : null;
  });
  return {
    days,
    months,
    columns: days.at(-1).column,
    periods,
    metrics: [
      [
        "Recorded contributions",
        [...counts.values()].reduce((total, count) => total + count, 0),
      ],
      [
        "Past 365 days",
        covered ? days.reduce((sum, d) => sum + d.count, 0) : null,
      ],
      [
        "Current streak",
        counts.has(today) || counts.has(dateKey(end - dayMs)) ? current : null,
      ],
      ["Longest recorded streak", longest],
    ],
  };
}
