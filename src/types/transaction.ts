export type SupportedBank = 'BCA' | 'BNI' | 'BRI' | 'DBS' | 'SeaBank' | 'UOB' | 'Unknown';

export interface Transaction {
  id?: string;
  date: string;
  description: string;
  incoming: number | null;
  outgoing: number | null;
  bank?: SupportedBank;
  sourceFile?: string;
}

export interface ParseIssue {
  fileName: string;
  bank?: SupportedBank;
  message: string;
  rowText?: string;
}

export interface ParserResult {
  bank: SupportedBank;
  transactions: Transaction[];
  issues: ParseIssue[];
  confidence?: number;
}

export interface BankParser {
  bank: SupportedBank;
  detect(text: string): number;
  parseTransactions(text: string): ParserResult;
}

export interface ParsedFileResult extends ParserResult {
  fileName: string;
  method: 'pdf-text' | 'ocr';
}
