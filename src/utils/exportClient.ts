import { transactionsToCsv } from '../services/csv/exportCsv';
import { transactionsToExcelHtml } from '../services/csv/exportExcel';
import type { Transaction } from '../types/transaction';

export function downloadCsv(transactions: Transaction[]) {
  downloadBlob(transactionsToCsv(transactions), 'statement-transactions.csv', 'text/csv;charset=utf-8');
}

export function downloadExcel(transactions: Transaction[]) {
  downloadBlob(transactionsToExcelHtml(transactions), 'statement-transactions.xls', 'application/vnd.ms-excel;charset=utf-8');
}

function downloadBlob(contents: BlobPart, fileName: string, type: string) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}
