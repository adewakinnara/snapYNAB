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
  bank: 'DBS',
  detect(text) {
    return keywordScore(text, [
      ['digibank', 100],
      [/\bDBS\b/i, 80],
      ['PT Bank DBS Indonesia', 60],
      ['Transaction History', 20]
    ]);
  },
  parseTransactions(text) {
    const layoutResult = parseDbsCardStatement(text);
    if (layoutResult.transactions.length > 0) {
      return layoutResult;
    }
    return parseByLineRules('DBS', text, rules);
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;

function parseDbsCardStatement(text: string): ParserResult {
  const transactions: Transaction[] = [];
  const issues: ParserResult['issues'] = [];
  const inferredYear = inferYear(text);
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  for (const line of lines) {
    if (/^PT\.?\s+BANK\s+DBS\s+INDONESIA/i.test(line)) {
      break;
    }

    const match = line.match(
      /^(?<date>\d{1,2}\/\d{1,2})\s+(?<postingDate>\d{1,2}\/\d{1,2})\s+(?<description>.+?)\s+Rp\.?\s*(?<amount>[\d.,\s]+)\s*(?<credit>CR)?$/i
    );

    if (!match?.groups) {
      continue;
    }

    const date = normalizeDate(toStandardDate(match.groups.date, inferredYear));
    const amount = parseAmount(match.groups.amount);
    const isCredit = Boolean(match.groups.credit);
    const transaction = {
      date: date ?? '',
      description: match.groups.description.trim(),
      incoming: isCredit ? amount : null,
      outgoing: isCredit ? null : amount,
      bank: 'DBS' as const
    };
    const validation = transactionSchema.safeParse(transaction);

    if (validation.success) {
      transactions.push(validation.data as Transaction);
    } else {
      issues.push({
        fileName: '',
        bank: 'DBS' as const,
        message: validation.error.issues[0]?.message ?? 'invalid row',
        rowText: line
      });
    }
  }

  return { bank: 'DBS' as const, transactions, issues };
}

function inferYear(text: string): string {
  const explicit = text.match(/\b\d{1,2}\/\d{1,2}\/(\d{2,4})\b/);
  if (explicit) {
    return explicit[1].length === 2 ? `20${explicit[1]}` : explicit[1];
  }

  return String(new Date().getFullYear());
}

function toStandardDate(monthDay: string, year: string): string {
  const [month, day] = monthDay.split('/');
  return `${day}/${month}/${year}`;
}
