import { holidayName } from '../data/holidays';

export const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

// Calendar keys represent local dates, not UTC instants.
export function dateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function localDate(key: string) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(key: string, days: number) {
  const date = localDate(key);
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

export function monthStart(key: string, offset = 0) {
  const date = localDate(key);
  return dateKey(new Date(date.getFullYear(), date.getMonth() + offset, 1));
}

export function monthCells(key: string) {
  const start = localDate(monthStart(key));
  const firstWeekday = (start.getDay() + 6) % 7;
  const days = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  const cells = Math.ceil((firstWeekday + days) / 7) * 7;
  return Array.from({ length: cells }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day < 1 || day > days ? null : dateKey(new Date(start.getFullYear(), start.getMonth(), day));
  });
}

export function monthLabel(key: string) {
  const date = localDate(key);
  return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

export function dateLabel(key: string, withYear = false) {
  const date = localDate(key);
  const year = withYear ? `${date.getFullYear()}年` : '';
  return `${year}${date.getMonth() + 1}月${date.getDate()}日 周${WEEKDAYS[date.getDay()]}`;
}

export type StudyRules = {
  days: number[];
  restDates: string[];
  holidays: boolean;
  vacations: boolean;
  vacationStart?: string;
  vacationEnd?: string;
};

export function isStudy(key: string, rules: StudyRules) {
  const date = localDate(key);
  const month = date.getMonth() + 1;
  const inVacation = rules.vacationStart && rules.vacationEnd
    ? rules.vacationStart <= key && key <= rules.vacationEnd
    : month === 7 || month === 8;

  return rules.days.includes(date.getDay())
    && !rules.restDates.includes(key)
    && !(rules.holidays && holidayName(key))
    && !(rules.vacations && inVacation);
}

export function nextStudy(key: string, rules: StudyRules) {
  if (rules.days.length === 0) return null;

  for (let offset = 1; offset <= 379; offset++) {
    const next = addDays(key, offset);
    if (isStudy(next, rules)) return next;
  }
  return null;
}

export function migrateRestDates(dates: (string | number)[]) {
  return [...new Set(dates.flatMap((date) => {
    if (typeof date === 'number') {
      return Number.isInteger(date) && date >= 1 && date <= 30
        ? [`2026-06-${String(date).padStart(2, '0')}`]
        : [];
    }
    return /^\d{4}-\d{2}-\d{2}$/.test(date) && dateKey(localDate(date)) === date ? [date] : [];
  }))];
}

export function ageFromBirthday(birthday: string, today = new Date()) {
  const match = /^(\d{4})([-./])(\d{1,2})(?:\2(\d{1,2}))?$/.exec(birthday.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[3]) - 1;
  const day = Number(match[4] ?? 1);
  const date = new Date(year, month, day);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day || date > today) {
    return null;
  }

  const currentMonth = today.getMonth();
  const birthdayPassed = currentMonth > month || (currentMonth === month && today.getDate() >= day);
  return today.getFullYear() - year - (birthdayPassed ? 0 : 1);
}

export function formatChildAge(birthday: string | undefined, fallbackAge: number, today = new Date()) {
  const fallback = `${fallbackAge}岁`;
  if (!birthday || ageFromBirthday(birthday, today) === null) return fallback;

  const match = /^(\d{4})([-./])(\d{1,2})\2(\d{1,2})$/.exec(birthday.trim());
  if (!match) return fallback;

  const months = (today.getFullYear() - Number(match[1])) * 12
    + today.getMonth() + 1 - Number(match[3])
    - (today.getDate() < Number(match[4]) ? 1 : 0);
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  return remainingMonths === 0 ? `${years}岁` : `${years}岁${remainingMonths}个月`;
}

export function ageRange(age: number) {
  if (age <= 5) return '3–5岁';
  if (age <= 8) return '6–8岁';
  return '9–12岁';
}

export function ageStageLabel(age: number) {
  if (age <= 5) return '感官启蒙';
  if (age <= 8) return '好奇探索';
  return '独立思考';
}
