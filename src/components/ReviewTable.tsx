import { CheckCircle, Search, Trash2 } from 'lucide-react';
import type { Transaction } from '../types/transaction';
import { useParserStore } from '../store/parserStore';

interface ReviewTableProps {
  transactions: Transaction[];
  onContinue: () => void;
}

export function ReviewTable({ transactions, onContinue }: ReviewTableProps) {
  const { search, bankFilter, issues, parsedFiles, setSearch, setBankFilter, updateTransaction, deleteTransaction } = useParserStore();
  const banks = ['All', ...Array.from(new Set(parsedFiles.map((file) => file.bank).filter((bank) => bank !== 'Unknown')))];
  const filtered = transactions.filter((transaction) => {
    const query = search.toLowerCase();
    const matchesSearch =
      !query ||
      transaction.description.toLowerCase().includes(query) ||
      transaction.date.includes(query) ||
      transaction.sourceFile?.toLowerCase().includes(query);
    const matchesBank = bankFilter === 'All' || transaction.bank === bankFilter;
    return matchesSearch && matchesBank;
  });

  return (
    <div className="flex flex-1 flex-col p-space-lg">
      <div className="mb-space-lg flex flex-col gap-space-md lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Extracted Data & Mapping</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {transactions.length} transactions found across {parsedFiles.length} file{parsedFiles.length === 1 ? '' : 's'}.
          </p>
        </div>
        <div className="flex flex-wrap gap-space-sm">
          {parsedFiles.map((file) => (
            <span key={file.fileName} className="rounded-full bg-surface-container-high px-3 py-1 font-label-md text-label-md text-primary">
              {file.bank} detected
            </span>
          ))}
        </div>
      </div>

      <div className="mb-space-md grid gap-space-md lg:grid-cols-[1fr_180px]">
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={17} />
          <input
            className="h-10 w-full rounded border border-outline-variant bg-surface-dim pl-10 pr-3 font-body-md text-body-md text-on-surface outline-none focus:border-primary"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search transactions"
          />
        </label>
        <select
          className="h-10 rounded border border-outline-variant bg-surface-dim px-3 font-label-md text-label-md text-on-surface outline-none focus:border-primary"
          value={bankFilter}
          onChange={(event) => setBankFilter(event.target.value)}
        >
          {banks.map((bank) => (
            <option key={bank}>{bank}</option>
          ))}
        </select>
      </div>

      {issues.length > 0 && (
        <div className="mb-space-md rounded-lg border border-tertiary-container bg-surface-container p-space-md">
          <div className="mb-2 font-label-md text-label-md uppercase text-tertiary">Parsing Errors</div>
          <div className="space-y-1 font-body-md text-body-md text-on-surface-variant">
            {issues.slice(0, 5).map((issue, index) => (
              <div key={`${issue.fileName}-${index}`}>{issue.fileName}: {issue.message}</div>
            ))}
            {issues.length > 5 && <div>{issues.length - 5} more issues hidden.</div>}
          </div>
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-lg">
        <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container-high p-space-md">
          <h3 className="font-label-md text-label-md text-on-surface">Extracted Data & Mapping</h3>
          <span className="flex items-center gap-1 rounded-full bg-tertiary-container px-2 py-1 font-label-md text-[10px] text-on-tertiary-container">
            <CheckCircle size={12} />
            Verify Mappings
          </span>
        </div>
        <div className="overflow-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-surface-container-low shadow-sm">
              <tr>
                {['Date', 'Payee', 'Memo', 'Outflow', 'Inflow', ''].map((header) => (
                  <th key={header} className="border-b border-outline-variant p-space-sm font-label-md text-label-md text-on-surface-variant">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50 font-data-mono text-data-mono">
              {filtered.map((transaction, index) => (
                <tr key={transaction.id} className={index % 2 ? 'h-row-height bg-surface-container/30 hover:bg-surface-container-highest' : 'h-row-height hover:bg-surface-container-highest'}>
                  <td className="p-space-sm">
                    <Cell value={transaction.date} onChange={(date) => updateTransaction(transaction.id!, { date })} />
                  </td>
                  <td className="p-space-sm">
                    <Cell value={transaction.description} onChange={(description) => updateTransaction(transaction.id!, { description })} wide />
                  </td>
                  <td className="p-space-sm text-right">
                    <AmountCell value={transaction.incoming} onChange={(incoming) => updateTransaction(transaction.id!, { incoming })} positive />
                  </td>
                  <td className="p-space-sm text-right">
                    <AmountCell value={transaction.outgoing} onChange={(outgoing) => updateTransaction(transaction.id!, { outgoing })} />
                  </td>
                  <td className="p-space-sm text-on-surface-variant">{transaction.bank}</td>
                  <td className="p-space-sm text-right">
                    <button className="text-on-surface-variant transition-colors hover:text-error" onClick={() => deleteTransaction(transaction.id!)}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="p-space-lg text-center font-body-md text-body-md text-on-surface-variant">No transactions match the current filters.</div>}
        </div>
        <div className="mt-auto flex items-center justify-end border-t border-outline-variant bg-surface-container-high p-space-md">
          <button
            className="flex items-center gap-2 rounded bg-primary-container px-6 py-2 font-label-md text-label-md text-on-primary-container shadow-sm transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
            disabled={transactions.length === 0}
            onClick={onContinue}
          >
            Confirm Mapping
          </button>
        </div>
      </div>
    </div>
  );
}

function Cell({ value, onChange, wide = false }: { value: string; onChange: (value: string) => void; wide?: boolean }) {
  return (
    <input
      className={['rounded border border-transparent bg-transparent p-1 text-on-surface outline-none focus:border-primary focus:bg-surface-dim', wide ? 'w-full' : 'w-28'].join(' ')}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function AmountCell({ value, onChange, positive = false }: { value: number | null; onChange: (value: number | null) => void; positive?: boolean }) {
  return (
    <input
      className={['w-32 rounded border border-transparent bg-transparent p-1 text-right outline-none focus:border-primary focus:bg-surface-dim', positive ? 'text-primary' : 'text-error'].join(' ')}
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value === '' ? null : Number(event.target.value))}
    />
  );
}
