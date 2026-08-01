import type { BankParser } from '../../types/transaction';
import { keywordScore, parseByLineRules } from '../common.js';

const rules = [
  {
    pattern:
      /^(?<date>\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(?<description>.+?)\s+(?<debit>[\d.,]+|-)\s+(?<credit>[\d.,]+|-)(?:\s+[\d.,]+)?$/i
  },
  {
    pattern:
      /^(?<date>\d{1,2}\s+[a-z]+\s+\d{2,4})\s+(?<description>.+?)\s+(?<amount>[\d.,]+)\s*(?<direction>d|c|debit|credit)$/i
  }
];

export const parser: BankParser = {
  bank: 'BNI',
  detect(text) {
    return keywordScore(text, [
      [/\bBNI\b/i, 90],
      ['Bank Negara Indonesia', 60],
      ['Mutasi Transaksi', 20],
      ['Rekening Tabungan', 10]
    ]);
  },
  parseTransactions(text) {
    return parseByLineRules('BNI', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;
