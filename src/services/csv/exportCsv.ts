import Papa from 'papaparse';
import type { Transaction } from '../../types/transaction';
import { formatAmountForCsv } from '../../utils/amount.js';

export function transactionsToCsv(transactions: Transaction[]): string {
  return Papa.unparse(
    transactions.map((transaction) => ({
      Date: transaction.date,
      Description: transaction.description,
      Incoming: formatAmountForCsv(transaction.incoming),
      Outgoing: formatAmountForCsv(transaction.outgoing)
    })),
    { columns: ['Date', 'Description', 'Incoming', 'Outgoing'] }
  );
}
