import { app } from './app.js';

const port = Number(process.env.PORT ?? 8787);
app.listen(port, () => {
  console.log(`Statement Parser API listening on http://localhost:${port}`);
});
