export const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

export function weekOf(d: number) {
  return new Date(Date.UTC(2026, 5, d)).getUTCDay();
}

export function dateLabel(d: number) {
  return `6月${d}日 周${WEEKDAYS[weekOf(d)]}`;
}

export function prettyDate(d: number) {
  if (!d) return '暂无可学习日期';
  const date = new Date(Date.UTC(2026, 5, d));
  return `${date.getUTCMonth() + 1}月${date.getUTCDate()}日 周${WEEKDAYS[date.getUTCDay()]}`;
}

export function isStudy(
  d: number,
  s: { days: number[]; restDates: number[]; holidays: boolean; vacations: boolean; vacationStart: string; vacationEnd: string }
) {
  const date = new Date(Date.UTC(2026, 5, d));
  const iso = date.toISOString().slice(0, 10);
  return (
    s.days.includes(date.getUTCDay()) &&
    !s.restDates.includes(d) &&
    !(s.holidays && d >= 19 && d <= 21) &&
    !(s.vacations && iso >= s.vacationStart && iso <= s.vacationEnd)
  );
}

export function nextStudy(
  d: number,
  s: { days: number[]; restDates: number[]; holidays: boolean; vacations: boolean; vacationStart: string; vacationEnd: string }
) {
  for (let next = d + 1; next < d + 380; next++) {
    if (isStudy(next, s)) return next;
  }
  return null;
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
