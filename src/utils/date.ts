export function normalizeDate(input: string): string | null {
  const value = input.trim();
  const monthMap: Record<string, string> = {
    jan: '01',
    januari: '01',
    feb: '02',
    februari: '02',
    mar: '03',
    maret: '03',
    apr: '04',
    april: '04',
    mei: '05',
    may: '05',
    jun: '06',
    juni: '06',
    jul: '07',
    juli: '07',
    aug: '08',
    agu: '08',
    agustus: '08',
    sep: '09',
    september: '09',
    oct: '10',
    okt: '10',
    oktober: '10',
    nov: '11',
    november: '11',
    dec: '12',
    des: '12',
    desember: '12'
  };

  const numeric = value.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/);
  if (numeric) {
    return formatParts(numeric[1], numeric[2], numeric[3]);
  }

  const words = value.toLowerCase().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{2,4})$/i);
  if (words) {
    const month = monthMap[words[2]];
    return month ? formatParts(words[1], month, words[3]) : null;
  }

  return null;
}

export function toDateValue(date: string): number {
  const [day, month, year] = date.split('/').map(Number);
  return new Date(year, month - 1, day).getTime();
}

function formatParts(dayValue: string, monthValue: string, yearValue: string): string | null {
  const day = Number(dayValue);
  const month = Number(monthValue);
  const year = Number(yearValue.length === 2 ? `20${yearValue}` : yearValue);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }

  return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
}
