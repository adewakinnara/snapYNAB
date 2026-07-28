import { CheckCircle, Download, FileSpreadsheet, RotateCcw } from 'lucide-react';
import type { Transaction } from '../types/transaction';
import { downloadCsv, downloadExcel } from '../utils/exportClient';

interface CompletionScreenProps {
  transactions: Transaction[];
  onReset: () => void;
}

export function CompletionScreen({ transactions, onReset }: CompletionScreenProps) {
  const outflow = transactions.reduce((sum, transaction) => sum + (transaction.outgoing ?? 0), 0);
  const inflow = transactions.reduce((sum, transaction) => sum + (transaction.incoming ?? 0), 0);

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-space-lg">
      <div className="flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative mb-space-lg">
          <div className="absolute inset-0 scale-150 rounded-full bg-primary opacity-20 blur-xl" />
          <CheckCircle className="relative z-10 text-primary drop-shadow-[0_0_15px_rgba(106,222,123,0.3)]" size={80} fill="currentColor" />
        </div>
        <h2 className="mb-space-xs font-headline-lg text-headline-lg text-on-surface">Conversion Complete!</h2>
        <p className="mb-space-lg font-body-lg text-body-lg text-on-surface-variant">
          Your PDF statement has been successfully processed and mapped to standard YNAB fields.
        </p>
        <div className="relative mb-space-lg grid w-full grid-cols-3 gap-space-sm overflow-hidden rounded-xl border border-outline-variant bg-surface-container p-space-md shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          <div className="absolute left-0 top-0 h-1 w-full bg-primary opacity-30" />
          <Summary label="Transactions" value={String(transactions.length)} />
          <Summary label="Outgoing" value={formatCurrency(outflow)} tone="error" />
          <Summary label="Incoming" value={formatCurrency(inflow)} tone="primary" />
        </div>
        <div className="flex w-full flex-col gap-space-md">
          <button
            className="flex w-full items-center justify-center gap-space-sm rounded-lg bg-primary-container py-3 font-label-md text-label-md text-on-primary-container shadow-[0_4px_14px_rgba(54,173,81,0.2)] transition-colors hover:bg-primary"
            onClick={() => downloadCsv(transactions)}
          >
            <Download size={18} />
            Download YNAB CSV
          </button>
          <button
            className="flex w-full items-center justify-center gap-space-sm rounded-lg border border-outline-variant bg-surface-container py-3 font-label-md text-label-md text-primary transition-colors hover:bg-surface-container-high"
            onClick={() => downloadExcel(transactions)}
          >
            <FileSpreadsheet size={18} />
            Download Excel
          </button>
          <button className="flex w-full items-center justify-center gap-space-sm py-2 font-label-md text-label-md text-primary transition-colors hover:text-primary-fixed" onClick={onReset}>
            <RotateCcw size={18} />
            Upload Another
          </button>
        </div>
      </div>
    </div>
  );
}

function Summary({ label, value, tone = 'default' }: { label: string; value: string; tone?: 'default' | 'primary' | 'error' }) {
  const color = tone === 'primary' ? 'text-primary' : tone === 'error' ? 'text-error' : 'text-on-surface';
  return (
    <div className="flex flex-col items-center justify-center rounded-lg bg-surface-container-high p-space-sm">
      <span className="mb-space-xs font-label-md text-label-md uppercase text-on-surface-variant">{label}</span>
      <span className={`font-data-mono text-xl ${color}`}>{value}</span>
    </div>
  );
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}
