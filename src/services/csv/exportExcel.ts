import type { Transaction } from '../../types/transaction';

export function transactionsToExcelHtml(transactions: Transaction[]): string {
  const rows = transactions
    .map(
      (transaction) => `
        <tr>
          <td>${escapeHtml(transaction.date)}</td>
          <td>${escapeHtml(transaction.description)}</td>
          <td>${transaction.incoming ?? ''}</td>
          <td>${transaction.outgoing ?? ''}</td>
        </tr>`
    )
    .join('');

  return `
    <html>
      <head><meta charset="utf-8" /></head>
      <body>
        <table>
          <thead>
            <tr><th>Date</th><th>Description</th><th>Incoming</th><th>Outgoing</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
    </html>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
