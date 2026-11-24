const CAREER_START_DATE = new Date(2023, 1, 1); // Feb 1, 2023
const MS_PER_YEAR = 1000 * 60 * 60 * 24 * 365.25;

/**
 * Returns total years of experience formatted to one decimal place (e.g. "3.8"),
 * calculated dynamically from the career start date.
 */
export function getDynamicExperienceYears(referenceDate: Date = new Date()): string {
  const elapsedMs = Math.max(0, referenceDate.getTime() - CAREER_START_DATE.getTime());
  const years = elapsedMs / MS_PER_YEAR;
  return years.toFixed(1);
}

/**
 * Formats an inclusive month-year duration (e.g. "3 Mos", "2 Yrs 4 Mos")
 * dynamically up to `end` or the current date when ongoing.
 */
export function formatExperienceDuration(
  startYear: number,
  startMonthIndex: number, // 0-based (0 = Jan, 8 = Sep)
  end?: { year: number; monthIndex: number },
  referenceDate: Date = new Date()
): string {
  const endYear = end ? end.year : referenceDate.getFullYear();
  const endMonth = end ? end.monthIndex : referenceDate.getMonth();

  const totalMonths = Math.max(
    1,
    (endYear - startYear) * 12 + (endMonth - startMonthIndex) + 1
  );

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'Yr' : 'Yrs'}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'Mo' : 'Mos'}`);
  }

  return parts.join(' ');
}
