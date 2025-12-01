//
// Date helpers to handle week ranges and formatting
//

// PUBLIC_INTERFACE
export function startOfWeek(date = new Date()) {
  /** Returns a Date representing the start of the week (Monday). */
  const d = new Date(date);
  const day = (d.getDay() + 6) % 7; // make Monday=0
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

// PUBLIC_INTERFACE
export function addDays(date, days) {
  /** Adds days to a Date and returns a new Date. */
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

// PUBLIC_INTERFACE
export function formatISODate(date) {
  /** Returns YYYY-MM-DD string for a Date. */
  const d = new Date(date);
  return d.toISOString().slice(0, 10);
}

// PUBLIC_INTERFACE
export function getWeekDays(start = startOfWeek()) {
  /** Returns 7 consecutive ISO dates starting from provided start date. */
  const days = [];
  for (let i = 0; i < 7; i += 1) {
    days.push(formatISODate(addDays(start, i)));
  }
  return days;
}
