import type { ParseIssue, ParserResult, SupportedBank, Transaction } from '../types/transaction';
import { parseAmount } from '../utils/amount.js';
import { normalizeDate } from '../utils/date.js';
import { transactionSchema } from '../services/parser/validation.js';

export interface LineRule {
  pattern: RegExp;
  dateGroup?: string;
  descriptionGroup?: string;
  debitGroup?: string;
  creditGroup?: string;
  amountGroup?: string;
  directionGroup?: string;
}

export function keywordScore(text: string, keywords: Array<[string | RegExp, number]>): number {
  return keywords.reduce((score, [keyword, weight]) => {
    const found = typeof keyword === 'string' ? text.toLowerCase().includes(keyword.toLowerCase()) : keyword.test(text);
    return found ? score + weight : score;
  }, 0);
}

export function parseByLineRules(bank: SupportedBank, text: string, rules: LineRule[]): ParserResult {
  const transactions: Transaction[] = [];
  const issues: ParseIssue[] = [];
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  for (const line of lines) {
    const ruleMatch = rules
      .map((rule) => ({ rule, match: line.match(rule.pattern) }))
      .find((entry) => entry.match?.groups);

    if (!ruleMatch?.match?.groups) {
      continue;
    }

    const { rule, match } = ruleMatch;
    const groups = match.groups as Record<string, string | undefined>;
    const date = normalizeDate(groups[rule.dateGroup ?? 'date'] ?? '');
    const description = (groups[rule.descriptionGroup ?? 'description'] ?? '').trim();
    const debit = parseAmount(groups[rule.debitGroup ?? 'debit'] ?? '');
    const credit = parseAmount(groups[rule.creditGroup ?? 'credit'] ?? '');
    const amount = parseAmount(groups[rule.amountGroup ?? 'amount'] ?? '');
    const direction = (groups[rule.directionGroup ?? 'direction'] ?? '').toLowerCase();

    let incoming = credit;
    let outgoing = debit;

    if (amount !== null) {
      const isCredit = /cr|kredit|masuk|setor|income|incoming/.test(direction);
      incoming = isCredit ? amount : null;
      outgoing = isCredit ? null : amount;
    }

    const transaction: Transaction = {
      date: date ?? '',
      description,
      incoming,
      outgoing,
      bank
    };

    const validation = transactionSchema.safeParse(transaction);
    if (validation.success) {
      transactions.push(validation.data as Transaction);
    } else {
      issues.push({ fileName: '', bank, message: validation.error.issues[0]?.message ?? 'invalid row', rowText: line });
    }
  }

  return { bank, transactions, issues };
}
