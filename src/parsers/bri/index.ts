import type { BankParser } from '../../types/transaction';
import { keywordScore, parseByLineRules } from '../common.js';

const rules = [
  {
    pattern:
      /^(?<date>\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(?<description>.+?)\s+(?<debit>[\d.,]+|-)\s+(?<credit>[\d.,]+|-)(?:\s+[\d.,]+)?$/i
  },
  {
    pattern:
      /^(?<date>\d{1,2}\s+[a-z]+\s+\d{2,4})\s+(?<description>.+?)\s+(?<amount>[\d.,]+)\s*(?<direction>debet|kredit)$/i
  }
];

export const parser: BankParser = {
  bank: 'BRI',
  detect(text) {
    return keywordScore(text, [
      [/\bBRI\b/i, 90],
      ['Bank Rakyat Indonesia', 70],
      ['BRImo', 20],
      ['Mutasi Rekening', 15]
    ]);
  },
  parseTransactions(text) {
    return parseByLineRules('BRI', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;
