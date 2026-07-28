import type { ParsedFileResult, ParseIssue, Transaction } from './transaction';

export interface ParseResponse {
  files: ParsedFileResult[];
  transactions: Transaction[];
  issues: ParseIssue[];
}
