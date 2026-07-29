import { parseStatementText } from '../../parsers/index.js';
import type { ParsedFileResult, ParseIssue, Transaction } from '../../types/transaction';
import { sortAndDedupeTransactions } from '../../utils/dedupe.js';
import { extractPdfText } from '../pdf/extractText.js';
import { recognizeStatementImage } from '../ocr/recognize.js';

export interface PipelineFile {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
}

export async function parseFiles(files: PipelineFile[]): Promise<{
  files: ParsedFileResult[];
  transactions: Transaction[];
  issues: ParseIssue[];
}> {
  const parsedFiles = await Promise.all(files.map(parseSingleFile));
  const transactions = sortAndDedupeTransactions(parsedFiles.flatMap((file) => file.transactions));
  const issues = parsedFiles.flatMap((file) => file.issues);
  return { files: parsedFiles, transactions, issues };
}

async function parseSingleFile(file: PipelineFile): Promise<ParsedFileResult> {
  const isPdf = file.mimeType === 'application/pdf' || /\.pdf$/i.test(file.fileName);
  const method = isPdf ? 'pdf-text' : 'ocr';
  const issues: ParseIssue[] = [];
  let text = '';
  let confidence: number | undefined;

  if (isPdf) {
    text = await extractPdfText(file.buffer);
    if (text.trim().length < 40) {
      const ocr = await recognizeStatementImage(file.buffer);
      text = ocr.text;
      confidence = ocr.confidence;
    }
  } else {
    const ocr = await recognizeStatementImage(file.buffer);
    text = ocr.text;
    confidence = ocr.confidence;
    if (ocr.confidence < 40) {
      issues.push({
        fileName: file.fileName,
        message: `OCR confidence too low (${Math.round(ocr.confidence)}%).`
      });
    }
  }

  const parsed = parseStatementText(text);
  const withSource = parsed.transactions.map((transaction) => ({
    ...transaction,
    id: crypto.randomUUID(),
    sourceFile: file.fileName,
    bank: parsed.bank
  }));

  return {
    fileName: file.fileName,
    bank: parsed.bank,
    method: confidence == null && isPdf ? 'pdf-text' : method,
    confidence,
    transactions: withSource,
    issues: [...issues, ...parsed.issues.map((issue) => ({ ...issue, fileName: file.fileName, bank: parsed.bank }))]
  };
}
