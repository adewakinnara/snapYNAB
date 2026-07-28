import { create } from 'zustand';
import type { ParseIssue, ParsedFileResult, Transaction } from '../types/transaction';

export type WorkflowStep = 'upload' | 'review' | 'download';

interface ParserState {
  step: WorkflowStep;
  files: File[];
  parsedFiles: ParsedFileResult[];
  transactions: Transaction[];
  issues: ParseIssue[];
  progress: number;
  isParsing: boolean;
  error: string | null;
  search: string;
  bankFilter: string;
  setStep: (step: WorkflowStep) => void;
  setFiles: (files: File[]) => void;
  startParsing: () => void;
  setProgress: (progress: number) => void;
  finishParsing: (payload: { files: ParsedFileResult[]; transactions: Transaction[]; issues: ParseIssue[] }) => void;
  failParsing: (error: string) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setSearch: (search: string) => void;
  setBankFilter: (bankFilter: string) => void;
  reset: () => void;
}

export const useParserStore = create<ParserState>((set) => ({
  step: 'upload',
  files: [],
  parsedFiles: [],
  transactions: [],
  issues: [],
  progress: 0,
  isParsing: false,
  error: null,
  search: '',
  bankFilter: 'All',
  setStep: (step) => set({ step }),
  setFiles: (files) => set({ files }),
  startParsing: () => set({ isParsing: true, error: null, progress: 8, step: 'review' }),
  setProgress: (progress) => set({ progress }),
  finishParsing: (payload) =>
    set({
      parsedFiles: payload.files,
      transactions: payload.transactions,
      issues: payload.issues,
      isParsing: false,
      progress: 100,
      step: 'review'
    }),
  failParsing: (error) => set({ error, isParsing: false, progress: 0 }),
  updateTransaction: (id, patch) =>
    set((state) => ({
      transactions: state.transactions.map((transaction) => (transaction.id === id ? { ...transaction, ...patch } : transaction))
    })),
  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((transaction) => transaction.id !== id)
    })),
  setSearch: (search) => set({ search }),
  setBankFilter: (bankFilter) => set({ bankFilter }),
  reset: () =>
    set({
      step: 'upload',
      files: [],
      parsedFiles: [],
      transactions: [],
      issues: [],
      progress: 0,
      isParsing: false,
      error: null,
      search: '',
      bankFilter: 'All'
    })
}));
