import type { BankParser, ParserResult, Transaction } from '../../types/transaction';
import { parseAmount } from '../../utils/amount.js';
import { normalizeDate } from '../../utils/date.js';
import { keywordScore, parseByLineRules } from '../common.js';
import { transactionSchema } from '../../services/parser/validation.js';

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
      [/\bTMRW\b/i, 100],
      ['Rincian Transaksi Anda', 100],
      [/\bUOB\b/i, 90],
      ['United Overseas Bank', 70],
      ['TOTAL TAGIHAN BULAN INI', 50],
      ['TAGIHAN BULAN LALU', 50],
      ['Tanggal Pembukuan', 40],
      ['Account Statement', 15]
    ]);
  },
  parseTransactions(text) {
    const cardStatement = parseUobCardStatement(text);
    if (cardStatement.transactions.length > 0) {
      return cardStatement;
    }
    return parseByLineRules('UOB', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;

// TMRW credit card statement layout: "<transaction date> <posting date> <description> <amount> [CR]".
// Unmarked rows are charges (outflow); rows suffixed "CR" are payments/credits (inflow).
function parseUobCardStatement(text: string): ParserResult {
  const transactions: Transaction[] = [];
  const issues: ParserResult['issues'] = [];
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  for (const line of lines) {
    const match = line.match(
      /^(?<date>\d{1,2}[-.]\d{1,2}[-.]\d{2,4})\s+\d{1,2}[-.]\d{1,2}[-.]\d{2,4}\s+(?<description>.+?)\s+(?<amount>[\d.,]+)\s*(?<credit>CR)?$/i
    );

    if (!match?.groups) {
      continue;
    }

    const date = normalizeDate(match.groups.date);
    const amount = parseAmount(match.groups.amount);
    const isCredit = Boolean(match.groups.credit);

    if (!date || amount === null) {
      continue;
    }

    const transaction: Transaction = {
      date,
      description: match.groups.description.trim(),
      incoming: isCredit ? amount : null,
      outgoing: isCredit ? null : amount,
      bank: 'UOB'
    };

    const validation = transactionSchema.safeParse(transaction);
    if (validation.success) {
      transactions.push(validation.data as Transaction);
    } else {
      issues.push({ fileName: '', bank: 'UOB', message: validation.error.issues[0]?.message ?? 'invalid row', rowText: line });
    }
  }

  return { bank: 'UOB', transactions, issues };
}
