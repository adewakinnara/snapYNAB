import type { Transaction } from '../types/transaction';
import { toDateValue } from './date.js';

export function sortAndDedupeTransactions(transactions: Transaction[]): Transaction[] {
  const seen = new Set<string>();
  return [...transactions]
    .sort((a, b) => toDateValue(a.date) - toDateValue(b.date))
    .filter((transaction) => {
      const key = [
        transaction.date,
        transaction.description.toLowerCase().replace(/\s+/g, ' ').trim(),
        transaction.incoming ?? '',
        transaction.outgoing ?? ''
      ].join('|');
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
}
