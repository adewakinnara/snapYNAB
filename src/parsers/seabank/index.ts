import type { BankParser, ParseIssue, Transaction } from '../../types/transaction';
import { parseAmount } from '../../utils/amount.js';
import { normalizeDate } from '../../utils/date.js';
import { keywordScore } from '../common.js';
import { transactionSchema } from '../../services/parser/validation.js';

const DATE_LINE = /^(\d{1,2}\s+[A-Za-z]{3,}\s+\d{4}),\s*\d{1,2}:\d{2}$/;
const TYPE_AMOUNT_LINE = /^(?:\S*\)\s*)?(?<type>[A-Za-z][A-Za-z ]*?)\s+(?<sign>[+-])?\s*Rp\.?\s*(?<amount>[\d.,]+)$/i;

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
    // SeaBank statements come from the mobile app's transaction-history screen,
    // not an exported document, so each transaction spans 3 lines rather than 1:
    // description, then "<type> <sign>Rp <amount>", then the date/time.
    const transactions: Transaction[] = [];
    const issues: ParseIssue[] = [];
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.replace(/\s+/g, ' ').trim())
      .filter(Boolean);

    for (let i = 2; i < lines.length; i += 1) {
      const dateMatch = lines[i].match(DATE_LINE);
      if (!dateMatch) {
        continue;
      }

      const amountMatch = lines[i - 1].match(TYPE_AMOUNT_LINE);
      if (!amountMatch?.groups) {
        continue;
      }

      const description = lines[i - 2];
      const date = normalizeDate(dateMatch[1]);
      const amount = parseAmount(amountMatch.groups.amount ?? '');
      const sign = amountMatch.groups.sign;

      if (!date || amount === null) {
        continue;
      }

      const transaction: Transaction = {
        date,
        description,
        incoming: sign === '+' ? amount : null,
        outgoing: sign === '+' ? null : amount,
        bank: 'SeaBank'
      };

      const validation = transactionSchema.safeParse(transaction);
      if (!validation.success) {
        issues.push({
          fileName: '',
          bank: 'SeaBank',
          message: validation.error.issues[0]?.message ?? 'invalid row',
          rowText: lines[i - 1]
        });
        continue;
      }

      transactions.push(validation.data as Transaction);
      if (!sign) {
        // OCR frequently drops the thin "-" glyph on this screen; default to
        // outgoing but flag it since we can't be sure it wasn't a credit.
        issues.push({
          fileName: '',
          bank: 'SeaBank',
          message: `Could not detect +/- sign for "${description}" — assumed outgoing, please verify.`,
          rowText: lines[i - 1]
        });
      }
    }

    return { bank: 'SeaBank', transactions, issues };
  }
};

export const detect = parser.detect;
export const parseTransactions = parser.parseTransactions;
