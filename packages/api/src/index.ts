import express, { Request, Response } from 'express';

const app = express();
const port = 3001;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Chess API Server', version: '1.0.0' });
});

app.listen(port, () => {
  console.log(`Chess API server is running on http://localhost:${port}`);
});