const PERIOD = /^(\d{4})\/(\d{1,2})(?:\/\d{1,2})?\s*[-–〜]\s*(?:(現在)|(\d{4})\/(\d{1,2})(?:\/\d{1,2})?)$/;

/** Notionの「2024/10/01-2024/11/30」を「2024年10月から11月」にする。読めない形式はそのまま返す */
export function formatPeriod(period: string): string {
  const match = period.trim().match(PERIOD);
  if (!match) return period;
  const [, startYear, startMonth, present, endYear, endMonth] = match;
  const start = `${startYear}年${Number(startMonth)}月`;
  if (present) return `${start}から現在`;
  const end = `${Number(endMonth)}月`;
  return `${start}から${endYear === startYear ? end : `${endYear}年${end}`}`;
}
