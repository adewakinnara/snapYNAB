import type { BankParser, ParserResult } from '../types/transaction';
import { parser as bca } from './bca';
import { parser as bni } from './bni';
import { parser as bri } from './bri';
import { parser as dbs } from './dbs';
import { parser as seabank } from './seabank';
import { parser as uob } from './uob';

export const bankParsers: BankParser[] = [dbs, uob, bca, bni, bri, seabank];

export function detectBank(text: string): BankParser | null {
  const matches = bankParsers
    .map((parser) => ({ parser, score: parser.detect(text) }))
    .sort((a, b) => b.score - a.score);

  return matches[0] && matches[0].score >= 40 ? matches[0].parser : null;
}

export function parseStatementText(text: string): ParserResult {
  const parser = detectBank(text);
  if (!parser) {
    return {
      bank: 'Unknown',
      transactions: [],
      issues: [{ fileName: '', bank: 'Unknown', message: 'Bank statement type could not be detected.' }]
    };
  }

  return parser.parseTransactions(text);
}
