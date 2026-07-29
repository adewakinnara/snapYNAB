import type { BankParser } from '../../types/transaction';
import { keywordScore, parseByLineRules } from '../common.js';

const rules = [
  {
    pattern:
      /^(?<date>\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(?<description>.+?)\s+(?<debit>[\d.,]+|-)\s+(?<credit>[\d.,]+|-)(?:\s+[\d.,]+)?$/i
  },
  {
    pattern:
      /^(?<date>\d{1,2}\s+[a-z]+\s+\d{2,4})\s+(?<description>.+?)\s+(?<amount>[\d.,]+)\s*(?<direction>keluar|masuk|debit|credit)$/i
  }
];

export const parser: BankParser = {
  bank: 'SeaBank',
  detect(text) {
    return keywordScore(text, [
      ['SeaBank', 100],
      ['Seabank Indonesia', 80],
      ['SeaBank Indonesia', 80],
      ['Mutasi Transaksi', 15]
    ]);
  },
  parseTransactions(text) {
    return parseByLineRules('SeaBank', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;
