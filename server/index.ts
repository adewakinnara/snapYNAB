import cors from 'cors';
import express from 'express';
import multer from 'multer';
import { parseFiles } from '../src/services/parser/pipeline';
import { transactionsToCsv } from '../src/services/csv/exportCsv';

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 20
  }
});

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_request, response) => {
  response.json({ ok: true });
});

app.post('/api/parse', upload.array('files'), async (request, response, next) => {
  try {
    const files = (request.files as Express.Multer.File[] | undefined) ?? [];
    if (files.length === 0) {
      response.status(400).json({ message: 'Upload at least one PDF, JPEG, or PNG file.' });
      return;
    }

    const invalid = files.find((file) => !['application/pdf', 'image/jpeg', 'image/png'].includes(file.mimetype));
    if (invalid) {
      response.status(415).json({ message: `${invalid.originalname} is not a supported file type.` });
      return;
    }

    const result = await parseFiles(
      files.map((file) => ({
        buffer: file.buffer,
        fileName: file.originalname,
        mimeType: file.mimetype
      }))
    );

    response.json(result);
  } catch (error) {
    next(error);
  }
});

app.post('/api/export/csv', (request, response) => {
  response.setHeader('Content-Type', 'text/csv; charset=utf-8');
  response.setHeader('Content-Disposition', 'attachment; filename="statement-transactions.csv"');
  response.send(transactionsToCsv(request.body.transactions ?? []));
});

app.use((error: Error, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  response.status(500).json({ message: error.message || 'Unexpected parsing error.' });
});

const port = Number(process.env.PORT ?? 8787);
app.listen(port, () => {
  console.log(`Statement Parser API listening on http://localhost:${port}`);
});
