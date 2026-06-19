export function getTodayStr() {
  return getDateStr(new Date());
}

export function getDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDate(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export function diffDays(a, b) {
  return Math.round((parseDate(a) - parseDate(b)) / 86400000);
}

/** Returns an array of date-strings for the last N days (inclusive today) */
export function getLastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    days.push(getDateStr(new Date(Date.now() - i * 86400000)));
  }
  return days;
}

/** Returns all date-strings for a given month (YYYY-MM) */
export function getDaysInMonth(year, month) {
  const days = [];
  const total = new Date(year, month, 0).getDate(); // month is 1-based here
  for (let d = 1; d <= total; d++) {
    days.push(`${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
  }
  return days;
}

/** Returns { currentStreak, longestStreak } */
export function calcStreaks(completions) {
  const dates = Object.keys(completions).filter(k => completions[k]).sort();
  if (!dates.length) return { currentStreak: 0, longestStreak: 0 };

  let longest = 1, cur = 1;
  for (let i = 1; i < dates.length; i++) {
    if (diffDays(dates[i], dates[i - 1]) === 1) {
      cur++;
      longest = Math.max(longest, cur);
    } else {
      cur = 1;
    }
  }

  // check if streak continues to today
  const today = getTodayStr();
  const yesterday = getDateStr(new Date(Date.now() - 86400000));
  const last = dates[dates.length - 1];
  let currentStreak = 0;
  if (last === today || last === yesterday) {
    currentStreak = 1;
    for (let i = dates.length - 2; i >= 0; i--) {
      if (diffDays(dates[i + 1], dates[i]) === 1) currentStreak++;
      else break;
    }
  }

  return { currentStreak, longestStreak: longest };
}

/** 0–5 heat level */
export function heatLevel(completions, date) {
  return completions[date] ? 5 : 0;
}

/** Weekly completion rate 0–100 */
export function weeklyRate(completions) {
  let done = 0;
  for (let i = 0; i < 7; i++) {
    const d = getDateStr(new Date(Date.now() - i * 86400000));
    if (completions[d]) done++;
  }
  return Math.round((done / 7) * 100);
}

export const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

export const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
