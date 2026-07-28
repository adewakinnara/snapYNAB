export function parseAmount(input: string): number | null {
  const cleaned = input
    .replace(/\s/g, '')
    .replace(/rp/gi, '')
    .replace(/[^\d,.-]/g, '');

  if (!cleaned || cleaned === '-' || cleaned === ',') {
    return null;
  }

  const normalized = normalizeSeparators(cleaned);
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) ? Math.abs(value) : null;
}

export function formatAmountForCsv(value: number | null): string {
  return value == null ? '' : String(value);
}

function normalizeSeparators(value: string): string {
  const commaCount = (value.match(/,/g) ?? []).length;
  const dotCount = (value.match(/\./g) ?? []).length;

  if (commaCount > 1 && dotCount === 0) {
    return value.replace(/,/g, '');
  }

  if (dotCount > 1 && commaCount === 0) {
    return value.replace(/\./g, '');
  }

  if (commaCount > 0 && dotCount > 0) {
    const lastComma = value.lastIndexOf(',');
    const lastDot = value.lastIndexOf('.');
    return lastComma > lastDot
      ? value.replace(/\./g, '').replace(',', '.')
      : value.replace(/,/g, '');
  }

  if (commaCount === 1) {
    const [, fraction = ''] = value.split(',');
    return fraction.length === 3 ? value.replace(',', '') : value.replace(',', '.');
  }

  if (dotCount === 1) {
    const [, fraction = ''] = value.split('.');
    return fraction.length === 3 ? value.replace('.', '') : value;
  }

  return value;
}
