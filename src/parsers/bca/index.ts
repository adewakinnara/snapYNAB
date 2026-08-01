import type { BankParser } from '../../types/transaction';
import { keywordScore, parseByLineRules } from '../common.js';

const rules = [
  {
    pattern:
      /^(?<date>\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(?<description>.+?)\s+(?<debit>[\d.,]+|-)\s+(?<credit>[\d.,]+|-)(?:\s+[\d.,]+)?$/i
  },
  {
    pattern:
      /^(?<date>\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(?<description>.+?)\s+(?<amount>[\d.,]+)\s*(?<direction>db|cr)$/i
  }
];

export const parser: BankParser = {
  bank: 'BCA',
  detect(text) {
    return keywordScore(text, [
      [/\bBCA\b/i, 80],
      ['Mutasi Rekening', 25],
      ['KlikBCA', 20],
      ['Saldo', 10]
    ]);
  },
  parseTransactions(text) {
    return parseByLineRules('BCA', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;
