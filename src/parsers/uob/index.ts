import type { BankParser } from '../../types/transaction';
import { keywordScore, parseByLineRules } from '../common.js';

const rules = [
  {
    pattern:
      /^(?<date>\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(?<description>.+?)\s+(?<debit>[\d.,]+|-)\s+(?<credit>[\d.,]+|-)(?:\s+[\d.,]+)?$/i
  },
  {
    pattern:
      /^(?<date>\d{1,2}\s+[a-z]+\s+\d{2,4})\s+(?<description>.+?)\s+(?<amount>[\d.,]+)\s*(?<direction>debit|credit|db|cr)$/i
  }
];

export const parser: BankParser = {
  bank: 'UOB',
  detect(text) {
    return keywordScore(text, [
      ['TMRW', 100],
      ['UOB', 90],
      ['United Overseas Bank', 70],
      ['Account Statement', 15]
    ]);
  },
  parseTransactions(text) {
    return parseByLineRules('UOB', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;
