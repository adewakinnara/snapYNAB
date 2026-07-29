import { createWorker } from 'tesseract.js';
import { preprocessImage } from './preprocess.js';

export interface OcrResult {
  text: string;
  confidence: number;
}

export async function recognizeStatementImage(buffer: Buffer): Promise<OcrResult> {
  const worker = await createWorker('eng+ind');
  try {
    const image = await preprocessImage(buffer);
    const result = await worker.recognize(image);
    return {
      text: result.data.text,
      confidence: result.data.confidence
    };
  } finally {
    await worker.terminate();
  }
}
